-- A função auxiliar só deve ser invocável por outras funções SECURITY DEFINER.
revoke all on function public.fn_verificar_sessao_professor(text) from public, anon, authenticated;
