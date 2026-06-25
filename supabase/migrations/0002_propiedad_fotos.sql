-- Leven SaaS — galería de fotos por propiedad
-- Agrega: tabla propiedad_fotos, RLS, índice por propiedad y trigger que mantiene cover_url sincronizada.

-- =============== PROPIEDAD_FOTOS ===============
create table if not exists public.propiedad_fotos (
  id uuid primary key default uuid_generate_v4(),
  propiedad_id uuid not null references public.propiedades(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  url text not null,
  storage_path text,                  -- ruta dentro del bucket "propiedades" (para borrar el archivo)
  alt text,
  posicion int default 0,
  es_portada boolean default false,
  created_at timestamptz default now()
);

create index if not exists propiedad_fotos_propiedad_idx
  on public.propiedad_fotos(propiedad_id);
create index if not exists propiedad_fotos_owner_idx
  on public.propiedad_fotos(owner_id);

-- Sólo puede haber 1 portada por propiedad
create unique index if not exists propiedad_fotos_unique_portada
  on public.propiedad_fotos(propiedad_id)
  where es_portada;

alter table public.propiedad_fotos enable row level security;

create policy "fotos_select_own" on public.propiedad_fotos
  for select using (auth.uid() = owner_id);
create policy "fotos_insert_own" on public.propiedad_fotos
  for insert with check (auth.uid() = owner_id);
create policy "fotos_update_own" on public.propiedad_fotos
  for update using (auth.uid() = owner_id);
create policy "fotos_delete_own" on public.propiedad_fotos
  for delete using (auth.uid() = owner_id);

-- =============== TRIGGER: sincronizar propiedades.cover_url ===============
-- Cuando se marca / desmarca una foto como portada, o se borra,
-- actualizamos cover_url de la propiedad correspondiente.
create or replace function public.sync_propiedad_cover()
returns trigger language plpgsql security definer as $$
declare
  v_propiedad_id uuid;
  v_new_cover text;
begin
  v_propiedad_id := coalesce(new.propiedad_id, old.propiedad_id);

  select url into v_new_cover
  from public.propiedad_fotos
  where propiedad_id = v_propiedad_id and es_portada = true
  order by created_at desc
  limit 1;

  if v_new_cover is null then
    -- si no hay portada explícita, usamos la primera foto disponible (por posición)
    select url into v_new_cover
    from public.propiedad_fotos
    where propiedad_id = v_propiedad_id
    order by posicion asc, created_at asc
    limit 1;
  end if;

  update public.propiedades
     set cover_url = v_new_cover,
         updated_at = now()
   where id = v_propiedad_id;

  return coalesce(new, old);
end;
$$;

drop trigger if exists trg_sync_cover_ins on public.propiedad_fotos;
create trigger trg_sync_cover_ins
  after insert on public.propiedad_fotos
  for each row execute function public.sync_propiedad_cover();

drop trigger if exists trg_sync_cover_upd on public.propiedad_fotos;
create trigger trg_sync_cover_upd
  after update of es_portada, posicion, url on public.propiedad_fotos
  for each row execute function public.sync_propiedad_cover();

drop trigger if exists trg_sync_cover_del on public.propiedad_fotos;
create trigger trg_sync_cover_del
  after delete on public.propiedad_fotos
  for each row execute function public.sync_propiedad_cover();
