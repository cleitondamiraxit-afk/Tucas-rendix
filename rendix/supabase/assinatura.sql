-- Rode UMA vez no SQL Editor do Supabase (pode rodar de novo sem problema).
-- Antes disso voce ja precisa ter rodado o banco.sql.
alter table public.perfis add column if not exists pago_ate timestamptz;
alter table public.perfis add column if not exists gratis boolean not null default false;

create or replace function public.tem_acesso() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfis where id = auth.uid() and not bloqueado
    and (admin or gratis or coalesce(pago_ate > now(), false)))
$$;

-- dias > 0 soma dias a partir de hoje (ou do fim da assinatura atual); dias = 0 remove
create or replace function public.liberar(alvo uuid, dias int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.sou_admin() then raise exception 'sem permissao'; end if;
  if dias < 0 or dias > 366 then raise exception 'dias invalido'; end if;
  update public.perfis set pago_ate = case when dias = 0 then null
    else greatest(coalesce(pago_ate, now()), now()) + make_interval(days => dias) end
  where id = alvo;
end $$;

create or replace function public.cortesia(alvo uuid, valor boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.sou_admin() then raise exception 'sem permissao'; end if;
  update public.perfis set gratis = valor where id = alvo;
end $$;

-- Salvar historico passa a exigir assinatura (ou admin/cortesia).
-- Esta regra e aplicada no servidor, entao nao da para burlar pelo navegador.
drop policy if exists criar_hist on public.historico;
create policy criar_hist on public.historico for insert to authenticated
  with check (usuario = auth.uid() and public.tem_acesso());
