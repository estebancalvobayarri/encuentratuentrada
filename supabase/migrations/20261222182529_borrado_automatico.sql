-- Plazos de la política de privacidad (privacidad.html). Si cambian aquí, cámbialos también allí.
create extension if not exists pg_cron;

select cron.schedule('zasfan-huellas', '7 * * * *', $$
  update public.propuestas set huella = null where huella is not null and creada_en < now() - interval '1 hour';
  update public.avisos set huella = null where huella is not null and creado_en < now() - interval '1 hour';
$$);
select cron.schedule('zasfan-caducados', '23 3 * * *', $$
  delete from public.avisos where confirmado_en is null and creado_en < now() - interval '7 days';
  delete from public.propuestas where creada_en < now() - interval '12 months';
$$);
