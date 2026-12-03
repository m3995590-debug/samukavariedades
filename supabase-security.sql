-- Execute in the Supabase SQL Editor after confirming the administrator account.
-- Then assign that account app_metadata.role = 'admin' and sign in again.
begin;

alter table public.produtos enable row level security;
alter table public.pedidos enable row level security;
alter table public.vendas enable row level security;

drop policy if exists "Acesso autenticado produtos" on public.produtos;
drop policy if exists "Acesso completo anon produtos" on public.produtos;
drop policy if exists "Acesso total produtos" on public.produtos;
drop policy if exists "Admin atualizar produtos" on public.produtos;
drop policy if exists "Admin excluir produtos" on public.produtos;
drop policy if exists "Admin inserir produtos" on public.produtos;
drop policy if exists "Leitura publica produtos" on public.produtos;
drop policy if exists "Produtos leitura publica" on public.produtos;

create policy "Public can read products"
  on public.produtos
  for select
  to anon, authenticated
  using (true);

create policy "Admins can manage products"
  on public.produtos
  for all
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Acesso completo anon pedidos" on public.pedidos;
drop policy if exists "Admin atualizar pedidos" on public.pedidos;
drop policy if exists "Admin ler pedidos" on public.pedidos;
drop policy if exists "Cliente ler proprios pedidos" on public.pedidos;
drop policy if exists "Inserir pedidos publico e autenticado" on public.pedidos;
drop policy if exists "Permitir criar pedidos" on public.pedidos;
drop policy if exists "Visitante ler pedidos por id" on public.pedidos;

create policy "Customers can read their own orders"
  on public.pedidos
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Customers can create their own orders"
  on public.pedidos
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Admins can read all orders"
  on public.pedidos
  for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update all orders"
  on public.pedidos
  for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Acesso autenticado vendas" on public.vendas;
drop policy if exists "Acesso completo anon vendas" on public.vendas;
drop policy if exists "Acesso total vendas" on public.vendas;

create policy "Admins can read sales"
  on public.vendas
  for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can create sales"
  on public.vendas
  for insert
  to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

commit;
