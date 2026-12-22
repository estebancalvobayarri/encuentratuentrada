-- Altas de aficionados para el aviso de bajada (con confirmación por email)
create table public.avisos (
  id bigint generated always as identity primary key,
  creado_en timestamptz not null default now(),
  email text not null check (char_length(email) between 3 and 160),
  deporte text not null check (char_length(deporte) <= 40),
  clave uuid not null unique default gen_random_uuid(),
  enviado_en timestamptz,
  confirmado_en timestamptz,
  huella text,
  unique (email, deporte)
);
comment on table public.avisos is 'Altas del formulario «Avísame». Solo se escribe a quien tiene confirmado_en.';
create index avisos_creado_en_idx on public.avisos (creado_en desc);
alter table public.avisos enable row level security;
revoke all on public.avisos from anon, authenticated;
grant select, insert, update, delete on public.avisos to service_role;

-- Clubes y personas con acceso
create type public.rol_club as enum ('admin', 'taquilla', 'lectura');

create table public.clubes (
  id text primary key check (id ~ '^[a-z0-9-]{2,40}$'),
  nombre text not null,
  corto text not null,
  deporte text not null check (deporte in ('futbol', 'futfem', 'baloncesto', 'futsal', 'balonmano', 'voleibol', 'hockey')),
  competicion text not null default '',
  recinto text not null default '',
  ciudad text not null default '',
  camiseta text not null default '',
  comision numeric(5,4) check (comision between 0 and 1),
  creado_en timestamptz not null default now()
);
comment on column public.clubes.comision is 'Tanto por uno (0.15 = 15 %); vacío mientras no esté acordada.';

create table public.miembros (
  club_id text not null references public.clubes on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  email text not null,
  rol public.rol_club not null,
  creado_en timestamptz not null default now(),
  primary key (club_id, user_id)
);
create index miembros_user_idx on public.miembros (user_id);

create table public.invitaciones (
  club_id text not null references public.clubes on delete cascade,
  email text not null check (email = lower(email) and email like '%_@_%'),
  rol public.rol_club not null,
  creado_en timestamptz not null default now(),
  primary key (club_id, email)
);

-- Partidos y butacas cedidas
create table public.partidos (
  id bigint generated always as identity primary key,
  club_id text not null references public.clubes on delete cascade,
  rival text not null check (char_length(rival) between 1 and 80),
  rival_camiseta text not null default '',
  competicion text not null default '' check (char_length(competicion) <= 80),
  recinto text not null default '' check (char_length(recinto) <= 120),
  inicio timestamptz not null,
  descuento_max smallint not null default 40 check (descuento_max between 10 and 60),
  uso text not null default 'excl' check (uso in ('excl', 'comp')),
  pausado boolean not null default false,
  creado_en timestamptz not null default now(),
  unique (club_id, rival, inicio)
);

create table public.butacas (
  id bigint generated always as identity primary key,
  partido_id bigint not null references public.partidos on delete cascade,
  zona text not null check (char_length(zona) between 1 and 60),
  fila text not null default '' check (char_length(fila) <= 20),
  butaca text not null check (char_length(butaca) between 1 and 20),
  precio_base numeric(8,2) not null check (precio_base > 0),
  precio_minimo numeric(8,2) not null default 0 check (precio_minimo >= 0),
  codigo_entrada text not null default '' check (char_length(codigo_entrada) <= 200),
  fichero_pdf text not null default '' check (char_length(fichero_pdf) <= 200),
  estado text not null default 'disponible' check (estado in ('disponible', 'vendida', 'retirada')),
  precio_venta numeric(8,2),
  vendida_en timestamptz,
  creada_en timestamptz not null default now(),
  check (precio_minimo <= precio_base),
  check ((estado = 'vendida') = (precio_venta is not null and vendida_en is not null)),
  unique (partido_id, zona, fila, butaca)
);

-- Quién puede qué. Las funciones viven en un esquema que la API no publica.
create schema if not exists privado;
grant usage on schema privado to authenticated;

create function privado.puede(club text, roles public.rol_club[] default null)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.miembros m
    where m.club_id = club and m.user_id = (select auth.uid()) and (roles is null or m.rol = any (roles)));
$$;
create function privado.puede_partido(partido bigint, roles public.rol_club[] default null)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.partidos p join public.miembros m on m.club_id = p.club_id
    where p.id = partido and m.user_id = (select auth.uid()) and (roles is null or m.rol = any (roles)));
$$;
revoke all on all functions in schema privado from public;
grant execute on all functions in schema privado to authenticated;

alter table public.clubes enable row level security;
alter table public.miembros enable row level security;
alter table public.invitaciones enable row level security;
alter table public.partidos enable row level security;
alter table public.butacas enable row level security;

revoke all on public.clubes, public.miembros, public.invitaciones, public.partidos, public.butacas from anon, authenticated;
grant select on public.clubes, public.miembros, public.invitaciones, public.partidos, public.butacas to authenticated;
grant insert (club_id, email, rol), delete on public.invitaciones to authenticated;
grant insert (club_id, rival, competicion, recinto, inicio, descuento_max, uso) on public.partidos to authenticated;
grant update (descuento_max, uso, pausado) on public.partidos to authenticated;
-- El club cede y retira butacas; vender solo puede hacerlo el servidor.
grant insert (partido_id, zona, fila, butaca, precio_base, precio_minimo, codigo_entrada, fichero_pdf) on public.butacas to authenticated;
grant update (estado) on public.butacas to authenticated;
grant all on public.clubes, public.miembros, public.invitaciones, public.partidos, public.butacas to service_role;

create policy "su club" on public.clubes for select to authenticated using (privado.puede(id));
create policy "su equipo" on public.miembros for select to authenticated using (privado.puede(club_id));
create policy "ver invitaciones" on public.invitaciones for select to authenticated using (privado.puede(club_id, '{admin}'));
create policy "invitar" on public.invitaciones for insert to authenticated with check (privado.puede(club_id, '{admin}'));
create policy "anular invitacion" on public.invitaciones for delete to authenticated using (privado.puede(club_id, '{admin}'));
create policy "ver partidos" on public.partidos for select to authenticated using (privado.puede(club_id));
create policy "crear partidos" on public.partidos for insert to authenticated with check (privado.puede(club_id, '{admin,taquilla}'));
create policy "cambiar partidos" on public.partidos for update to authenticated
  using (privado.puede(club_id, '{admin,taquilla}')) with check (privado.puede(club_id, '{admin,taquilla}'));
create policy "ver butacas" on public.butacas for select to authenticated using (privado.puede_partido(partido_id));
create policy "ceder butacas" on public.butacas for insert to authenticated
  with check (estado = 'disponible' and privado.puede_partido(partido_id, '{admin,taquilla}'));
create policy "retirar butacas" on public.butacas for update to authenticated
  using (estado = 'disponible' and privado.puede_partido(partido_id, '{admin,taquilla}'))
  with check (estado = 'retirada');

-- Resumen por zona y precio, con los permisos de quien pregunta
create view public.cupos with (security_invoker = true) as
  select partido_id, zona, precio_base, precio_minimo,
    count(*)::int as cedidas,
    count(*) filter (where estado = 'vendida')::int as vendidas,
    count(*) filter (where estado = 'retirada')::int as retiradas,
    coalesce(sum(precio_venta), 0) as ingresos
  from public.butacas group by partido_id, zona, precio_base, precio_minimo;
revoke all on public.cupos from anon, authenticated;
grant select on public.cupos to authenticated;

create function public.retirar_butacas(p_partido bigint, p_zona text, p_base numeric, p_minimo numeric, p_cuantas int)
returns int language sql security invoker set search_path = '' as $$
  with elegidas as (
    select id from public.butacas
    where partido_id = p_partido and zona = p_zona and precio_base = p_base and precio_minimo = p_minimo and estado = 'disponible'
    order by id desc limit greatest(p_cuantas, 0) for update skip locked
  ), hechas as (
    update public.butacas b set estado = 'retirada' from elegidas e where b.id = e.id returning b.id
  ) select count(*)::int from hechas;
$$;

-- Al entrar, convierte las invitaciones del email verificado en acceso al club
create function public.aceptar_invitaciones()
returns void language plpgsql security definer set search_path = '' as $$
declare correo text;
begin
  select lower(u.email) into correo from auth.users u
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null;
  if correo is null then return; end if;
  insert into public.miembros (club_id, user_id, email, rol)
    select i.club_id, (select auth.uid()), correo, i.rol from public.invitaciones i where i.email = correo
    on conflict (club_id, user_id) do nothing;
  delete from public.invitaciones i where i.email = correo;
end $$;
revoke all on function public.retirar_butacas, public.aceptar_invitaciones from public, anon;
grant execute on function public.retirar_butacas, public.aceptar_invitaciones to authenticated;

-- Entradas emitidas (PDF o ZIP): carpeta privada por club, club/partido/fichero
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('entradas', 'entradas', false, 52428800, '{application/pdf,application/zip,application/x-zip-compressed}');
create policy "subir entradas" on storage.objects for insert to authenticated
  with check (bucket_id = 'entradas' and privado.puede((storage.foldername(name))[1], '{admin,taquilla}'));
create policy "ver entradas" on storage.objects for select to authenticated
  using (bucket_id = 'entradas' and privado.puede((storage.foldername(name))[1]));
