CREATE OR REPLACE FUNCTION public.claim_quest_prize(_name text, _phone text, _answers jsonb)
 RETURNS TABLE(code text, item text, description text, image text, already boolean)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
 _n text := trim(coalesce(_name, ''));
 _digits text := regexp_replace(coalesce(_phone, ''), '[^0-9]', '', 'g');
 _p text; _uid uuid; _rewards boolean; _duplicate boolean;
BEGIN
 IF length(_n) NOT BETWEEN 1 AND 100 OR length(coalesce(_phone,'')) > 30 OR jsonb_typeof(_answers) IS DISTINCT FROM 'object' OR octet_length(_answers::text) > 4000 THEN RAISE EXCEPTION 'Invalid signup'; END IF;
 IF left(_digits,3) = '251' THEN _digits := substr(_digits,4); ELSIF left(_digits,1) = '0' THEN _digits := substr(_digits,2); END IF;
 IF _digits !~ '^[79][0-9]{8}$' THEN RAISE EXCEPTION 'Enter an Ethiopian mobile number'; END IF;
 _p := '+251' || _digits;
 PERFORM pg_advisory_xact_lock(hashtextextended(_p,0));
 SELECT coalesce((SELECT s.rewards_enabled FROM public.quest_settings s WHERE s.id='quest'),true) INTO _rewards;
 SELECT EXISTS (
   SELECT 1 FROM public.waitlist_submissions w
   WHERE w.source='quest' AND regexp_replace(w.phone,'[^0-9]','','g') = '251' || _digits
 ) INTO _duplicate;
 IF NOT _duplicate THEN
   INSERT INTO public.waitlist_submissions(name,email,phone,role,source,wants_alerts,notes)
   VALUES (_n,'',_p,'member','quest',coalesce((_answers->>'wants_alerts')::boolean,true),left((_answers || jsonb_build_object('rewards_enabled',_rewards))::text,4000));
 END IF;
 IF _duplicate OR EXISTS (
   SELECT 1 FROM public.inventory_units u
   WHERE u.assigned_at IS NOT NULL AND regexp_replace(u.assigned_phone,'[^0-9]','','g') = '251' || _digits
 ) THEN
   RETURN QUERY SELECT NULL::text,NULL::text,NULL::text,NULL::text,true;
   RETURN;
 END IF;
 IF NOT _rewards THEN RETURN QUERY SELECT NULL::text,NULL::text,NULL::text,NULL::text,false; RETURN; END IF;
 PERFORM pg_advisory_xact_lock(777001);
 IF (SELECT count(*) FROM public.inventory_units WHERE assigned_at > now()-interval '10 minutes') >= 15 THEN RETURN QUERY SELECT NULL::text,NULL::text,NULL::text,NULL::text,false; RETURN; END IF;
 SELECT x.id INTO _uid FROM public.inventory_units x JOIN public.inventory_items i ON i.id=x.item_id WHERE i.quest_reward AND x.assigned_at IS NULL AND x.claimed_at IS NULL ORDER BY x.created_at LIMIT 1 FOR UPDATE OF x SKIP LOCKED;
 IF _uid IS NULL THEN RETURN QUERY SELECT NULL::text,NULL::text,NULL::text,NULL::text,false; RETURN; END IF;
 UPDATE public.inventory_units SET assigned_at=now(),assigned_name=_n,assigned_phone=_p WHERE id=_uid;
 RETURN QUERY SELECT u.code,i.name,i.description,i.image_path,false FROM public.inventory_units u JOIN public.inventory_items i ON i.id=u.item_id WHERE u.id=_uid;
END;
$function$;

GRANT EXECUTE ON FUNCTION public.claim_quest_prize(text, text, jsonb) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_quest_signup(text, text, jsonb) TO anon, authenticated;