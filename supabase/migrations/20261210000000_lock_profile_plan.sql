-- Impede que o usuário altere o próprio plano/assinatura pelo navegador.
-- Antes: a policy "Users can update own profile" permitia UPDATE em qualquer coluna,
-- então qualquer usuário podia se tornar 'pro' com a chave anônima.
-- O app não grava em profiles pelo frontend: o perfil é criado pelo trigger
-- on_auth_user_created e o plano é atualizado pelo webhook do Stripe (service role).

revoke insert, update on table public.profiles from anon, authenticated;
grant update (name) on table public.profiles to authenticated;

drop policy if exists "Users can insert own profile" on public.profiles;
