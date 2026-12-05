-- Rode este arquivo inteiro, uma vez, no SQL Editor do Supabase.
create table public.perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  nome text not null default '' check (char_length(nome) <= 60),
  foto text check (foto is null or foto = id::text || '/foto'),
  foto_v bigint not null default 0,
  admin boolean not null default false,
  bloqueado boolean not null default false,
  criado_em timestamptz not null default now()
);

create table public.historico (
  id bigint generated always as identity primary key,
  usuario uuid not null default auth.uid() references public.perfis(id) on delete cascade,
  banco text not null check (char_length(banco) <= 40),
  produto text not null check (char_length(produto) <= 60),
  pct numeric not null check (pct between 0 and 1000),
  inicial numeric not null check (inicial between 0 and 1000000000),
  mensal numeric not null check (mensal between 0 and 1000000000),
  meses int not null check (meses between 1 and 120),
  cdi numeric not null check (cdi between 0 and 1000),
  total numeric not null check (total >= 0),
  criado_em timestamptz not null default now()
);

create function public.novo_usuario() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (id, email, nome)
  values (new.id, new.email, left(coalesce(new.raw_user_meta_data->>'nome', ''), 60));
  return new;
end $$;
create trigger ao_criar_usuario after insert on auth.users
for each row execute function public.novo_usuario();

create function public.sou_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfis where id = auth.uid() and admin and not bloqueado)
$$;

create function public.ativo() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfis where id = auth.uid() and not bloqueado)
$$;

create function public.bloquear(alvo uuid, valor boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.sou_admin() then raise exception 'sem permissao'; end if;
  update public.perfis set bloqueado = valor where id = alvo and not admin;
end $$;

alter table public.perfis enable row level security;
alter table public.historico enable row level security;

-- O usuario so pode alterar nome e foto. Nunca o campo admin ou bloqueado.
revoke all on public.perfis from anon, authenticated;
grant select on public.perfis to authenticated;
grant update (nome, foto, foto_v) on public.perfis to authenticated;
revoke all on public.historico from anon, authenticated;
grant select, insert, delete on public.historico to authenticated;

create policy ver_perfil on public.perfis for select to authenticated
  using (id = auth.uid() or public.sou_admin());
create policy editar_perfil on public.perfis for update to authenticated
  using (id = auth.uid() and public.ativo()) with check (id = auth.uid());
create policy ver_hist on public.historico for select to authenticated
  using ((usuario = auth.uid() and public.ativo()) or public.sou_admin());
create policy criar_hist on public.historico for insert to authenticated
  with check (usuario = auth.uid() and public.ativo());
create policy apagar_hist on public.historico for delete to authenticated
  using ((usuario = auth.uid() and public.ativo()) or public.sou_admin());

-- Fotos de perfil: ate 2 MB, somente imagens. O link da foto e publico.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 2097152, array['image/jpeg','image/png','image/webp','image/gif']);
create policy ver_minha_foto on storage.objects for select to authenticated
  using (bucket_id = 'fotos' and name = auth.uid()::text || '/foto');
create policy enviar_foto on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and name = auth.uid()::text || '/foto' and public.ativo());
create policy trocar_foto on storage.objects for update to authenticated
  using (bucket_id = 'fotos' and name = auth.uid()::text || '/foto' and public.ativo());
