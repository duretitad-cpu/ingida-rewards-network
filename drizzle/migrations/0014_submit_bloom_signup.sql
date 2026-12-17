CREATE OR REPLACE FUNCTION public.submit_bloom_signup(_name text, _phone text, _flower text, _answers jsonb)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.waitlist_submissions(name, email, phone, role, source, wants_alerts, notes)
  VALUES (
    trim(_name),
    '',
    _phone,
    'member',
    'bloom',
    true,
    jsonb_build_object('flower', _flower, 'answers', _answers)::text
  );
  RETURN true;
END;
$$;
GRANT EXECUTE ON FUNCTION public.submit_bloom_signup(text, text, text, jsonb) TO anon, authenticated;