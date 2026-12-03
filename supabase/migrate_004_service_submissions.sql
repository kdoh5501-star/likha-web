-- LIKHA migrate 004 — 실제 서비스 등록: 크리에이터 신청 → 관리자 승인 → 공개
-- Supabase SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전합니다.
--
-- 흐름
--   1) 크리에이터가 크리에이터 센터 > My services 에서 신청 (service_submissions, 원화 가격 없음, 본인 작업비 ₱만 제안)
--   2) PM/관리자가 admin.html > 서비스 심사 에서 한국어 제목·설명·원화 가격을 정해 승인 → services 에 공개
--   3) 크리에이터는 원화 판매가를 볼 수 없음 (service_submissions 에는 ₱ 제안만, services 의 원화는 고객 사이트 가격)

-- ---------- 1. services: 새 컬럼 + 자동 번호 ----------
create sequence if not exists services_id_seq start 1001;
alter table services alter column id set default nextval('services_id_seq');
alter table services alter column slug drop not null;
alter table services add column if not exists creator_id uuid references profiles(id) on delete set null;
alter table services add column if not exists description text;
alter table services add column if not exists hook text;
alter table services add column if not exists thumb_url text;
alter table services add column if not exists gallery text[] not null default '{}';
alter table services add column if not exists creator_card jsonb not null default '{}';   -- {name, role, years, tools[], bio, level} 고객 사이트 표시용
alter table services add column if not exists created_at timestamptz not null default now();
alter table services add column if not exists updated_at timestamptz not null default now();
drop trigger if exists services_touch on services; create trigger services_touch before update on services for each row execute function touch_updated();

-- ---------- 2. 예시 서비스 삭제 (1~12) ----------
-- 주문이 걸려 있는 예시는 지울 수 없어서 비공개(active=false) 처리, 나머지는 삭제
update services set active = false where id between 1 and 12;
delete from services s where s.id between 1 and 12 and not exists (select 1 from orders o where o.service_id = s.id);

-- 공개 읽기는 active 인 것만, 관리는 PM/관리자
drop policy if exists s_read on services; create policy s_read on services for select using (active or is_staff());
drop policy if exists s_admin on services;
drop policy if exists s_staff on services; create policy s_staff on services for all using (is_staff()) with check (is_staff());

-- ---------- 3. 크리에이터 서비스 신청 ----------
create table if not exists service_submissions (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null default auth.uid() references profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','changes','approved','rejected','withdrawn')),
  cat text not null check (cat in ('shorts','long','thumb','motion','ai','sub')),
  title text not null, description text not null,
  packages jsonb not null default '[]',      -- [{name, scope, days, rev, fee_php}]  크리에이터 제안 (₱, 크리에이터 몫)
  images text[] not null default '{}',       -- service-media 버킷 공개 URL (첫 장 = 썸네일)
  links text[] not null default '{}',        -- 포트폴리오 링크
  tools text[] not null default '{}',
  note text,                                 -- 크리에이터 메모
  admin_note text,                           -- 반려/수정 요청 사유 (크리에이터에게 보임)
  service_id int references services(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists ss_creator_idx on service_submissions(creator_id, created_at desc);
create index if not exists ss_status_idx on service_submissions(status);
drop trigger if exists ss_touch on service_submissions; create trigger ss_touch before update on service_submissions for each row execute function touch_updated();

alter table service_submissions enable row level security;
drop policy if exists ss_own_read on service_submissions; create policy ss_own_read on service_submissions for select using (creator_id = auth.uid() or is_staff());
drop policy if exists ss_own_ins on service_submissions; create policy ss_own_ins on service_submissions for insert
  with check (creator_id = auth.uid() and status = 'pending' and my_role() = 'creator' and service_id is null and admin_note is null);
drop policy if exists ss_own_upd on service_submissions; create policy ss_own_upd on service_submissions for update
  using (creator_id = auth.uid() and status in ('pending','changes'))
  with check (creator_id = auth.uid() and status in ('pending','withdrawn') and service_id is null);
drop policy if exists ss_staff on service_submissions; create policy ss_staff on service_submissions for all using (is_staff()) with check (is_staff());

-- 알림: 새 신청 → PM/관리자 전원, 상태 변경 → 크리에이터
create or replace function on_submission() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' or (new.status = 'pending' and old.status is distinct from 'pending') then
    insert into notifications (user_id, kind, vars, link)
      select p.id, 'nt_svc_new', jsonb_build_object('t', new.title), '#services/' || new.id from profiles p where p.role in ('pm','admin');
  elsif new.status is distinct from old.status and new.status in ('approved','changes','rejected') then
    insert into notifications (user_id, kind, vars, link)
      values (new.creator_id, 'nt_svc_' || new.status, jsonb_build_object('t', new.title), '#services/' || new.id);
  end if;
  return new;
end $$;
drop trigger if exists ss_notify on service_submissions;
create trigger ss_notify after insert or update on service_submissions for each row execute function on_submission();

-- ---------- 4. 서비스 이미지 버킷 (공개 읽기, 본인 폴더에만 업로드) ----------
insert into storage.buckets (id, name, public) values ('service-media','service-media',true) on conflict (id) do update set public = true;
drop policy if exists st_media_ins on storage.objects; create policy st_media_ins on storage.objects for insert
  with check (bucket_id = 'service-media' and auth.uid() is not null and ((storage.foldername(name))[1] = auth.uid()::text or is_staff()));
drop policy if exists st_media_own on storage.objects; create policy st_media_own on storage.objects for delete
  using (bucket_id = 'service-media' and ((storage.foldername(name))[1] = auth.uid()::text or is_staff()));
drop policy if exists st_media_read on storage.objects; create policy st_media_read on storage.objects for select using (bucket_id = 'service-media');

select 'ok' as migrate_004, (select count(*) from services where active) as active_services;
