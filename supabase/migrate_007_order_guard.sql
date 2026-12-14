-- LIKHA migrate 007 — 주문 금액 서버 검증 · 고객 주문 수정 범위 제한 · 크리에이터 실적 자가수정 차단 · 리뷰 저장 허용
-- Supabase SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전합니다.

-- 1) 주문 생성 시 금액을 DB가 직접 계산해서 검증 (브라우저가 보낸 금액을 믿지 않음)
create or replace function orders_insert_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare pk jsonb; opts jsonb; base int; opt_sum int := 0; sub int; disc int := 0; o jsonb;
begin
  if is_staff() or auth.uid() is null then return new; end if;   -- 관리자/서버(service role)는 통과
  select p, s.options into pk, opts
    from services s, jsonb_array_elements(s.packages) p
   where s.id = new.service_id and s.active and p->>'n' = new.package_code limit 1;
  if pk is null then raise exception '판매 중인 서비스/패키지가 아닙니다.'; end if;
  if new.qty is null or new.qty < 1 or new.qty > 100 then raise exception '수량이 올바르지 않습니다.'; end if;
  base := (pk->>'price')::int;
  for o in select * from jsonb_array_elements(coalesce(new.options, '[]')) loop
    select coalesce(opt_sum, 0) + (x->>'price')::int into opt_sum
      from jsonb_array_elements(coalesce(opts, '[]')) x where x->>'n' = o #>> '{}' limit 1;
    if not found then raise exception '옵션이 올바르지 않습니다: %', o #>> '{}'; end if;
  end loop;
  sub := (base + opt_sum) * new.qty;
  if new.coupon = 'WELCOME10' then disc := round(sub * 0.1); elsif new.coupon is not null and new.coupon <> '' then raise exception '사용할 수 없는 쿠폰입니다.'; end if;
  if new.amount <> sub - disc then raise exception '결제 금액이 상품 가격과 다릅니다. (요청 %, 실제 %)', new.amount, sub - disc; end if;
  new.status := 'pending_payment'; new.payment := null; new.pm_id := null; new.rating := null; new.review := null;
  new.deliverables := null; new.delivered_at := null; new.confirmed_at := null;
  return new;
end $$;
drop trigger if exists orders_insert_guard on orders;
create trigger orders_insert_guard before insert on orders for each row execute function orders_insert_guard();

-- 2) 고객은 자기 주문에서 정해진 것만 바꿀 수 있음 (금액·결제정보·서비스 등은 잠금)
create or replace function orders_client_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if is_staff() or auth.uid() is null then return new; end if;
  if new.order_no is distinct from old.order_no or new.client_id is distinct from old.client_id
     or new.service_id is distinct from old.service_id or new.package_code is distinct from old.package_code
     or new.options is distinct from old.options or new.qty is distinct from old.qty
     or new.amount is distinct from old.amount or new.coupon is distinct from old.coupon
     or new.payment is distinct from old.payment or new.pm_id is distinct from old.pm_id
     or new.due_at is distinct from old.due_at or new.delivered_at is distinct from old.delivered_at
     or new.deliverables is distinct from old.deliverables or new.created_at is distinct from old.created_at then
    raise exception '이 주문 정보는 직접 바꿀 수 없습니다.';
  end if;
  if new.status is distinct from old.status and not (
       (old.status = 'paid' and new.status = 'req') or
       (old.status = 'req' and new.status = 'req') or
       (old.status = 'delivered' and new.status in ('work', 'done'))) then
    raise exception '주문 상태를 % → % 로 바꿀 수 없습니다.', old.status, new.status;
  end if;
  if (new.rating is distinct from old.rating or new.review is distinct from old.review) and new.status <> 'done' then
    raise exception '리뷰는 구매 확정 후에 남길 수 있습니다.';
  end if;
  if new.requirements is distinct from old.requirements and old.status not in ('paid', 'req', 'delivered') then
    raise exception '지금은 요청사항을 바꿀 수 없습니다.';
  end if;
  return new;
end $$;
drop trigger if exists orders_client_guard on orders;
create trigger orders_client_guard before update on orders for each row execute function orders_client_guard();

-- 구매 확정(done) 주문에도 고객이 리뷰를 남길 수 있도록 (기존 정책은 done 상태 수정을 막아 리뷰가 저장되지 않았음)
drop policy if exists o_client_upd on orders;
create policy o_client_upd on orders for update
  using (client_id = auth.uid() and status in ('paid', 'req', 'delivered', 'done'))
  with check (client_id = auth.uid());

-- 3) 크리에이터 실적·등급 숫자는 본인이 못 바꿈, 온보딩 완료 후 되돌리기(역할 재선택) 차단
create or replace function profiles_self_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if is_staff() or auth.uid() is null then return new; end if;
  new.deliveries := old.deliveries; new.first_pass := old.first_pass; new.ontime := old.ontime; new.level := old.level;
  if old.onboarded then new.onboarded := true; new.role := old.role; end if;
  new.created_at := old.created_at;
  return new;
end $$;
drop trigger if exists profiles_self_guard on profiles;
create trigger profiles_self_guard before update on profiles for each row execute function profiles_self_guard();

select 'ok' as migrate_007;
