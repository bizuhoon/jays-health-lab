-- Generated from data/knowledge-seed.json
-- Run after data/member-schema.sql

insert into knowledge_categories (key, label, sort_order) values
  ('biomechanics', '운동역학', 1),
  ('nutrition_science', '영양학', 2),
  ('psychophysiology', '생리심리학', 3),
  ('anatomy', '해부학', 4)
on conflict (key) do update set
  label = excluded.label,
  sort_order = excluded.sort_order;

insert into knowledge_content (id, category_key, title, summary, source_url, published_at) values
  ('biomechanics-squat-hip-hinge', 'biomechanics', '스쿼트와 힙힌지, 어디서 갈라지는가', '하체 운동을 무릎 굽힘과 고관절 접힘 관점으로 구분해 루틴 선택 기준을 만든다.', null, null),
  ('biomechanics-pain-free-range', 'biomechanics', '통증 없는 가동범위부터 루틴을 짜는 법', '운동 강도를 올리기 전에 관절별 안전 범위와 보상 패턴을 먼저 확인한다.', null, null),
  ('nutrition-science-macro-targets', 'nutrition_science', '감량과 증량의 탄단지 비율은 왜 달라야 하나', '같은 칼로리라도 목표에 따라 탄수화물, 단백질, 지방 배분이 달라지는 이유를 정리한다.', null, null),
  ('nutrition-science-eating-out', 'nutrition_science', '외식할 때 기록이 무너지지 않는 선택 기준', '배달과 외식 상황에서도 단백질, 총열량, 식이섬유를 놓치지 않는 우선순위를 만든다.', null, null),
  ('psychophysiology-sleep-recovery', 'psychophysiology', '수면 부족이 식욕과 회복을 흔드는 방식', '수면, 스트레스, 운동 회복, 식단 이탈이 서로 연결되는 흐름을 설명한다.', null, null),
  ('psychophysiology-routine-adherence', 'psychophysiology', '루틴은 의지가 아니라 마찰 설계다', '기록, 운동, 식단을 오래 유지하기 위해 환경과 행동 단서를 설계한다.', null, null),
  ('anatomy-shoulder-basics', 'anatomy', '어깨 운동 전에 알아야 할 견갑골 기본', '어깨 통증과 운동 효율을 좌우하는 견갑 움직임을 쉬운 언어로 정리한다.', null, null),
  ('anatomy-core-bracing', 'anatomy', '코어는 복근이 아니라 압력 조절이다', '플랭크와 중량운동에서 코어가 어떻게 몸통 안정성을 만드는지 설명한다.', null, null)
on conflict (id) do update set
  category_key = excluded.category_key,
  title = excluded.title,
  summary = excluded.summary,
  source_url = excluded.source_url,
  published_at = excluded.published_at;
