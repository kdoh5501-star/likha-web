-- LIKHA migrate 005 — RLS 재귀(stack depth limit exceeded) 방지
-- my_role()/is_staff() 가 profiles 를 읽을 때 profiles 의 RLS(is_staff 호출)로 다시 들어가 무한 재귀가 나던 문제.
-- security definer 로 RLS 를 우회해 역할만 조회한다. (2026-12-03 운영 DB에 적용 완료)
create or replace function my_role() returns user_role language sql stable security definer set search_path = public as $$ select role from profiles where id = auth.uid() $$;
create or replace function is_staff() returns boolean language sql stable security definer set search_path = public as $$ select coalesce((select role from profiles where id = auth.uid()) in ('pm','admin'), false) $$;
