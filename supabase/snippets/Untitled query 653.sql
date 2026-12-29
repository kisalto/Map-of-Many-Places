CREATE OR REPLACE FUNCTION public.debug_auth_context()
RETURNS jsonb
LANGUAGE sql
STABLE
AS $$
  SELECT jsonb_build_object('uid', auth.uid(), 'role', auth.role());
$$;

REVOKE ALL ON FUNCTION public.debug_auth_context() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.debug_auth_context() TO authenticated;