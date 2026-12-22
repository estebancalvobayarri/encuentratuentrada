# ZasFan · encuentratuentrada

Maqueta web de ZasFan: entradas oficiales de última hora para eventos deportivos. Los clubes ceden las butacas que no van a vender y el precio baja por tramos a medida que se acerca el partido. No es reventa.

## Páginas
- `index.html`: portada para aficionados, con los clubes socios, el ticker de partidos y el mapa de recintos.
- `comprar.html`: lista de partidos, ficha con las camisetas de los equipos, curva de precio y compra de demostración. Acepta `?d=futbol` (deporte) y `?club=vcf` (club socio).
- `clubes.html`: página para clubes. El formulario de propuesta envía de verdad a acuerdos@zasfan.es con la función de Supabase `supabase/functions/propuesta`, que además guarda cada propuesta en la tabla `propuestas`. Necesita el secreto `SMTP_PASS` (contraseña del buzón).
- `panel-clubes.html`: panel de clubes. Con sesión iniciada lee y guarda en Supabase (cada club ve solo lo suyo); «Ver una demostración» usa datos inventados. El primer acceso de un club se da añadiendo el club en `clubes` y el email en `invitaciones`.
- `index.html`, formulario «Avísame»: función `supabase/functions/aviso`, con confirmación por email y baja.
- `privacidad.html`, `aviso-legal.html` y `cookies.html`: textos legales, con `legal.css`. Los plazos de borrado se cumplen solos con las tareas de `supabase/migrations/*_borrado_automatico.sql`.

## Datos de ejemplo
Los clubes socios, los rivales y los partidos están en `js/zasfan-datos.js`. Cada equipo se muestra con un nombre corto y una camiseta plana de colores aproximados (`img/equipos/`), sin mangas en baloncesto.

Socios supuestos para la demo: Valencia CF, Levante UD, Villarreal CF, Elche CF, CD Castellón y Valencia Basket. En fútbol sala: Servigroup Peñíscola (Liga Prime Futsal) y Family Cash Alzira FS (Segunda División Futsal).

Equipos femeninos (temporada 2026-27, confirmado en ligaf.es, BeSoccer y feb.es): Valencia CF Femenino (Liga F), Levante UD Femenino y Villarreal CF Femenino (Primera Federación Femenina) y Valencia Basket Femenino (Liga Femenina Endesa). La competición aparece solo como texto.

**Aviso:** los convenios son supuestos, los precios son estimaciones y los nombres pertenecen a cada club. Usar nombres de clubes y ligas reales en una web pública es un tema legal (marcas) que debe revisar un abogado antes de difundirla.

## Condiciones para clubes
Comisión del 15 % por entrada vendida y pago al club en las 48 horas siguientes al partido. Aparecen en `clubes.html` y en la demostración de `panel-clubes.html`.

## Imágenes para compartir
`img/compartir.png` y `img/compartir-clubes.png` (1200 × 630).
