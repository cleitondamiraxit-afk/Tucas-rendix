-- Rode SOMENTE se voce ja tinha rodado o assinatura.sql.
-- Libera de novo o salvamento do historico para qualquer conta ativa.
drop policy if exists criar_hist on public.historico;
create policy criar_hist on public.historico for insert to authenticated
  with check (usuario = auth.uid() and public.ativo());
