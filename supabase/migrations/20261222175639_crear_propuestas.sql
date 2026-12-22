create table public.propuestas (
  id bigint generated always as identity primary key,
  creada_en timestamptz not null default now(),
  club text not null check (char_length(club) between 1 and 120),
  deporte text not null default '' check (char_length(deporte) <= 40),
  persona text not null default '' check (char_length(persona) <= 120),
  email text not null check (char_length(email) between 3 and 160),
  partidos text not null default '' check (char_length(partidos) <= 3000),
  avisado_en timestamptz,
  huella text
);
comment on table public.propuestas is 'Envíos del formulario de clubes.html. Solo escribe la función «propuesta».';
comment on column public.propuestas.avisado_en is 'Cuándo salió el aviso a acuerdos@zasfan.es; vacío si no ha salido.';
comment on column public.propuestas.huella is 'Huella de la IP para limitar envíos; se borra pasada una hora, con el siguiente envío.';
create index propuestas_creada_en_idx on public.propuestas (creada_en desc);

-- Sin políticas: desde la web nadie puede leer ni escribir directamente.
alter table public.propuestas enable row level security;
revoke all on public.propuestas from anon, authenticated;
grant select, insert, update on public.propuestas to service_role;
