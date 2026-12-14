-- LIKHA migrate 008 — 서비스 영어 버전(English 모드에서 표시). 비어 있으면 한국어 원문을 보여줌.
-- en = {title, description, hook, pk:[{desc, inc[]}], opts:[{n, desc}], faq:[{q,a}], creator:{name, role, bio}}
-- 여러 번 실행해도 안전합니다.

alter table services add column if not exists en jsonb not null default '{}';

update services set en = jsonb_build_object(
  'title', 'Reels & Shorts editing reviewed by a Korean PD, from a 3-second hook to Korean-style captions',
  'hook', '3-second hook',
  'description', E'Handled directly by BucksMedia, a video production company run by a Korean CEO. Our in-house editing team in the Philippines edits, and a Korean PD plans and does the final review.\n\nWe pull the strongest moment of your footage to the front to build a 3-second hook, then add bold Korean-style captions, BGM and sound effects, and deliver short-form videos that are ready to post. We match the tone of online stores, clinics, academies and personal brand channels.',
  'pk', jsonb_build_array(
    jsonb_build_object('desc', '1 Short (up to 60 seconds)', 'inc', jsonb_build_array('Cut editing', 'Korean-style captions', 'BGM & sound effects')),
    jsonb_build_object('desc', '5 Shorts', 'inc', jsonb_build_array('Cut editing', 'Bold Korean-style captions', 'BGM & sound effects', 'Thumbnail cover')),
    jsonb_build_object('desc', '10 Shorts', 'inc', jsonb_build_array('Cut editing', 'Bold Korean-style captions', 'BGM & sound effects', 'Thumbnail cover', 'Hook copywriting'))),
  'opts', jsonb_build_array(
    jsonb_build_object('n', 'Rush delivery (24 hours)', 'desc', 'Turnaround cut to one day'),
    jsonb_build_object('n', '1 extra revision', 'desc', '')),
  'creator', jsonb_build_object('name', 'BucksMedia', 'role', 'Video production',
    'bio', E'BucksMedia is a video production company run by a Korean CEO. We hire editors directly in the Philippines, and every project is planned and reviewed by a Korean PD.\nOver 700 million cumulative YouTube views, 200+ projects and 50+ clients.')
) where id = 1001;

update services set en = jsonb_build_object(
  'title', 'YouTube long-form editing: cuts, captions and color grading, ready to upload',
  'hook', 'Long-form editing',
  'description', E'Handled directly by BucksMedia, a video production company run by a Korean CEO. Our in-house editing team in the Philippines edits, and a Korean PD plans and does the final review.\n\nWe take interviews, lectures, vlogs and professional channel long-form through cut editing, captions, color grading and insert graphics, and deliver them ready to upload. We start by proposing a caption style that fits your channel.',
  'pk', jsonb_build_array(
    jsonb_build_object('desc', '1 video up to 10 minutes', 'inc', jsonb_build_array('Cut editing', 'Basic captions', 'BGM')),
    jsonb_build_object('desc', '1 video up to 15 minutes', 'inc', jsonb_build_array('Cut editing', 'Highlight captions', 'BGM & sound effects', 'Color grading')),
    jsonb_build_object('desc', '1 video up to 20 minutes', 'inc', jsonb_build_array('Cut editing', 'Highlight captions', 'BGM & sound effects', 'Color grading', 'Insert graphics', '1 thumbnail'))),
  'opts', jsonb_build_array(
    jsonb_build_object('n', 'Rush delivery (2 days faster)', 'desc', ''),
    jsonb_build_object('n', '1 extra thumbnail', 'desc', '')),
  'creator', jsonb_build_object('name', 'BucksMedia', 'role', 'Video production',
    'bio', E'BucksMedia is a video production company run by a Korean CEO. We hire editors directly in the Philippines, and every project is planned and reviewed by a Korean PD.\nOver 700 million cumulative YouTube views, 200+ projects and 50+ clients.')
) where id = 1002;

select 'ok' as migrate_008, (select count(*) from services where en <> '{}'::jsonb) as services_with_en;
