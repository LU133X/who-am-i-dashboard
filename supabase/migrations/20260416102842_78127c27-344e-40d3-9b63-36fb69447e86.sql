
-- Drop the restrictive select policy
DROP POLICY "Users can view their own results" ON public.quiz_results;

-- Replace with: everyone can read results (needed for leaderboard + explore)
CREATE POLICY "Anyone can view quiz results"
  ON public.quiz_results FOR SELECT USING (true);
