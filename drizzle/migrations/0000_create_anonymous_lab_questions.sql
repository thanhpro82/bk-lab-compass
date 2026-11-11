CREATE TABLE public.lab_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_slug TEXT NOT NULL,
  question TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT lab_questions_lab_slug_check CHECK (lab_slug IN ('robotics', 'ai-data', 'materials', 'energy', 'biomedical')),
  CONSTRAINT lab_questions_question_length_check CHECK (char_length(btrim(question)) BETWEEN 15 AND 1000),
  CONSTRAINT lab_questions_question_trimmed_check CHECK (question = btrim(question))
);
GRANT INSERT ON public.lab_questions TO anon, authenticated;
GRANT ALL ON public.lab_questions TO service_role;
ALTER TABLE public.lab_questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit anonymous lab questions"
  ON public.lab_questions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);