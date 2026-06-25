-- Leven SaaS — schema inicial
-- Tablas: profiles, propiedades, leads, pipeline_stages, deals, deal_notes
-- RLS: cada usuario sólo accede a sus propios registros (multi-tenant simple por owner_id)

create extension if not exists "uuid-ossp";

-- =============== PROFILES ===============
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  agency_name text,
  avatar_url text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- Trigger para crear profile al registrarse
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============== PROPIEDADES ===============
create table if not exists public.propiedades (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  titulo text not null,
  descripcion text,
  tipo text check (tipo in ('casa','departamento','terreno','local','oficina','otro')) default 'casa',
  operacion text check (operacion in ('venta','alquiler','alquiler_temporal')) default 'venta',
  estado text check (estado in ('disponible','reservada','vendida','pausada')) default 'disponible',
  precio numeric(14,2),
  moneda text default 'USD',
  direccion text,
  ciudad text,
  provincia text,
  ambientes int,
  dormitorios int,
  banos int,
  superficie_m2 numeric(10,2),
  cover_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists propiedades_owner_idx on public.propiedades(owner_id);

alter table public.propiedades enable row level security;
create policy "props_select_own" on public.propiedades for select using (auth.uid() = owner_id);
create policy "props_insert_own" on public.propiedades for insert with check (auth.uid() = owner_id);
create policy "props_update_own" on public.propiedades for update using (auth.uid() = owner_id);
create policy "props_delete_own" on public.propiedades for delete using (auth.uid() = owner_id);

-- =============== LEADS ===============
create table if not exists public.leads (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  nombre text not null,
  email text,
  telefono text,
  origen text check (origen in ('web','referido','portal','redes','llamada','otro')) default 'web',
  interes text,
  presupuesto numeric(14,2),
  notas text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists leads_owner_idx on public.leads(owner_id);

alter table public.leads enable row level security;
create policy "leads_select_own" on public.leads for select using (auth.uid() = owner_id);
create policy "leads_insert_own" on public.leads for insert with check (auth.uid() = owner_id);
create policy "leads_update_own" on public.leads for update using (auth.uid() = owner_id);
create policy "leads_delete_own" on public.leads for delete using (auth.uid() = owner_id);

-- =============== PIPELINE (deals + stages) ===============
-- Etapas fijas del MVP: nuevo, contactado, visita, oferta, cerrado, perdido
create table if not exists public.deals (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  lead_id uuid references public.leads(id) on delete set null,
  propiedad_id uuid references public.propiedades(id) on delete set null,
  titulo text not null,
  stage text not null check (stage in ('nuevo','contactado','visita','oferta','cerrado','perdido')) default 'nuevo',
  valor numeric(14,2),
  moneda text default 'USD',
  probabilidad int check (probabilidad between 0 and 100) default 20,
  posicion int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists deals_owner_idx on public.deals(owner_id);
create index if not exists deals_stage_idx on public.deals(stage);

alter table public.deals enable row level security;
create policy "deals_select_own" on public.deals for select using (auth.uid() = owner_id);
create policy "deals_insert_own" on public.deals for insert with check (auth.uid() = owner_id);
create policy "deals_update_own" on public.deals for update using (auth.uid() = owner_id);
create policy "deals_delete_own" on public.deals for delete using (auth.uid() = owner_id);

-- =============== STORAGE BUCKET PARA FOTOS ===============
-- Ejecutar manualmente en Supabase Dashboard si la CLI no aplica esto:
insert into storage.buckets (id, name, public)
values ('propiedades', 'propiedades', true)
on conflict (id) do nothing;

create policy "props_storage_select_public" on storage.objects
  for select using (bucket_id = 'propiedades');
create policy "props_storage_insert_own" on storage.objects
  for insert with check (bucket_id = 'propiedades' and auth.role() = 'authenticated');
create policy "props_storage_update_own" on storage.objects
  for update using (bucket_id = 'propiedades' and owner = auth.uid());
create policy "props_storage_delete_own" on storage.objects
  for delete using (bucket_id = 'propiedades' and owner = auth.uid());
