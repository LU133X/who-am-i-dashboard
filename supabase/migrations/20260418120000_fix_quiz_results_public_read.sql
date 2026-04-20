-- Drop existing restrictive SELECT policy
DROP POLICY IF EXISTS "Users can view their own results" ON public.quiz_results;

-- Drop existing policies to recreate them with consistent naming
DROP POLICY IF EXISTS "Users can insert their own results" ON public.quiz_results;
DROP POLICY IF EXISTS "Users can delete their own results" ON public.quiz_results;

-- Allow everyone (authenticated and anonymous) to read quiz results
CREATE POLICY "Anyone can view quiz results"
  ON public.quiz_results FOR SELECT 
  USING (true);

-- Only authenticated users can insert their own results
CREATE POLICY "Users can insert their own results"
  ON public.quiz_results FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Only owners can update their own results
CREATE POLICY "Users can update their own results"
  ON public.quiz_results FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Only owners can delete their own results
CREATE POLICY "Users can delete their own results"
  ON public.quiz_results FOR DELETE 
  USING (auth.uid() = user_id);