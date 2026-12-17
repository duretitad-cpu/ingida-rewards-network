-- Run against the project database; rollback leaves no test contacts behind.
BEGIN;
SET LOCAL ROLE anon;
SELECT public.submit_bloom_signup('  Bloom Function Test  ', '+251 911 000 014', 'Rose', '{"occasion":"Welcome"}'::jsonb);
RESET ROLE;
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.waitlist_submissions
    WHERE name = 'Bloom Function Test'
      AND phone = '+251 911 000 014'
      AND email = ''
      AND role = 'member'
      AND source = 'bloom'
      AND wants_alerts = true
      AND notes::jsonb = '{"flower":"Rose","answers":{"occasion":"Welcome"}}'::jsonb
  ) THEN
    RAISE EXCEPTION 'Bloom signup did not save the expected CRM fields';
  END IF;
END;
$$;
ROLLBACK;