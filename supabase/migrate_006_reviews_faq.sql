-- LIKHA migrate 006 — 서비스별 FAQ, 공개 리뷰·평점 (구매 확정 후 남긴 실제 리뷰만)
-- Supabase SQL Editor 에서 한 번 실행. 여러 번 실행해도 안전합니다.

alter table services add column if not exists faq jsonb not null default '[]';   -- [{q, a}]

-- 서비스별 평점 요약 (고객 사이트 카드·상세에 표시). 주문 본문은 노출하지 않고 숫자만.
create or replace function service_rating_stats()
returns table (service_id int, avg_rating numeric, review_count int)
language sql stable security definer set search_path = public as $$
  select o.service_id, round(avg(o.rating)::numeric, 1), count(*)::int
  from orders o join services s on s.id = o.service_id and s.active
  where o.rating is not null and o.status = 'done'
  group by o.service_id
$$;

-- 서비스 상세의 리뷰 목록. 이름은 첫 글자만 남기고 가림.
create or replace function service_reviews(sid int)
returns table (rating int, review text, who text, package_code text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select o.rating, o.review,
         coalesce(left(p.name, 1), '고') || '**',
         o.package_code, o.updated_at
  from orders o left join profiles p on p.id = o.client_id
  where o.service_id = sid and o.rating is not null and o.status = 'done'
  order by o.updated_at desc
  limit 50
$$;

grant execute on function service_rating_stats() to anon, authenticated;
grant execute on function service_reviews(int) to anon, authenticated;

select 'ok' as migrate_006;
