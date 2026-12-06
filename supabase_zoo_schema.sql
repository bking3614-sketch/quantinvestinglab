-- ============================================================================
-- [주린이 동물원: 숲속 주식 대탐험] Supabase 모둠활동 테이블 & Realtime & RLS
-- Supabase Dashboard -> SQL Editor 에 붙여넣고 Run 해주세요.
-- ============================================================================

-- 1. 모둠 방 테이블 (zoo_rooms)
CREATE TABLE IF NOT EXISTS public.zoo_rooms (
  id TEXT PRIMARY KEY, -- 6자리 랜덤 방 코드 (예: ZOO777)
  host_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'playing', 'finished')),
  current_round INTEGER NOT NULL DEFAULT 1,
  stock_prices JSONB NOT NULL DEFAULT '{"acorn":1000,"honey":1000,"carrot":1000,"ice":1000}'::jsonb,
  current_news JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. 모둠 참가자 테이블 (zoo_players)
CREATE TABLE IF NOT EXISTS public.zoo_players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id TEXT NOT NULL REFERENCES public.zoo_rooms(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  nickname TEXT NOT NULL,
  character_role TEXT NOT NULL DEFAULT '🐣 꼬마 투자자',
  cash INTEGER NOT NULL DEFAULT 10000,
  portfolio JSONB NOT NULL DEFAULT '{"acorn":0,"honey":0,"carrot":0,"ice":0}'::jsonb,
  is_ready BOOLEAN NOT NULL DEFAULT FALSE,
  turn_finished BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (room_id, user_id)
);

-- 3. RLS(Row Level Security) 활성화 및 로그인 유저 읽기/쓰기 정책
ALTER TABLE public.zoo_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.zoo_players ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "zoo_rooms_auth_all" ON public.zoo_rooms;
CREATE POLICY "zoo_rooms_auth_all"
  ON public.zoo_rooms
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "zoo_players_auth_all" ON public.zoo_players;
CREATE POLICY "zoo_players_auth_all"
  ON public.zoo_players
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 4. Supabase Realtime 실시간 구독 활성화
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'zoo_rooms'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.zoo_rooms;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'zoo_players'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.zoo_players;
  END IF;
END $$;
