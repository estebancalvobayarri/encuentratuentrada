# ZasFan · encuentratuentrada

Maqueta web de ZasFan: entradas oficiales de última hora para eventos deportivos. Los organizadores (clubes, federaciones, circuitos y recintos) ceden las butacas que no van a vender y el precio baja por tramos a medida que se acerca el partido. No es reventa.

## Páginas
- `index.html`: portada para aficionados, con los clubes socios, el ticker de partidos y el mapa de recintos.
- `comprar.html`: lista de partidos, ficha con las camisetas de los equipos, curva de precio y compra de demostración. Acepta `?d=futbol` (deporte) y `?club=mar` (club socio).
- `organizadores.html`: página para organizadores (zasfan.es/organizadores). `clubes.html` y `clubes/` solo redirigen a ella, para que sigan valiendo los enlaces ya compartidos. El formulario de propuesta envía de verdad a acuerdos@zasfan.es con la función de Supabase `supabase/functions/propuesta`, que además guarda cada propuesta en la tabla `propuestas`. Necesita el secreto `SMTP_PASS` (contraseña del buzón).
- `organizadores/demo/`: vídeo de demostración (zasfan.es/organizadores/demo). `clubes/demo/` redirige a ella y guarda el fichero del vídeo.
- `panel-clubes.html`: panel de organizadores. Conserva el nombre del fichero porque los enlaces de acceso por email vuelven a esa dirección. Con sesión iniciada lee y guarda en Supabase (cada club ve solo lo suyo); «Ver una demostración» usa datos inventados. El primer acceso de un club se da añadiendo el club en `clubes` y el email en `invitaciones`.
- `index.html`, formulario «Avísame»: función `supabase/functions/aviso`, con confirmación por email y baja.
- `privacidad.html`, `aviso-legal.html` y `cookies.html`: textos legales, con `legal.css`. Los plazos de borrado se cumplen solos con las tareas de `supabase/migrations/*_borrado_automatico.sql`.

## Vocabulario
Quien cede las entradas es el «organizador». «Club» se usa solo para un club concreto (los de ejemplo) y en los nombres internos (`clubes`, `CLUBS`, `Club`).

## Datos de ejemplo
Los clubes, los rivales y los partidos están en `js/zasfan-datos.js` y son inventados, igual que las ciudades, los recintos y las competiciones. Cada equipo se muestra con un nombre corto y una camiseta plana (`img/equipos/`), sin mangas en baloncesto. No añadas nombres, escudos ni marcas de clubes reales sin un acuerdo firmado.

## Condiciones para organizadores
Comisión del 15 % por entrada vendida y pago al organizador en las 48 horas siguientes al partido. Aparecen en `organizadores.html` y en la demostración de `panel-clubes.html`.

## Tramos
Iguales en todos los partidos (`TRAMOS` en `js/zasfan-precio.js`): 20 % a 48 h, 35 % a 24 h y 50 % a 3 h, sobre el precio de la entrada.
- Hasta que faltan 48 h, un partido no se muestra ni se anuncia en la web pública. El panel del club sí lo enseña.
- Una zona solo se vende si el precio final es menor que el de taquilla.
- El mínimo del club (`precio_minimo_eur`) manda sobre el tramo. `partidos.descuento_max` ya no se usa en la web.

## Precio final
El aficionado ve un único precio en toda la web: el del club más 1 € de gestión por entrada (`GESTION` en `js/zasfan-precio.js`).
- El euro se suma después del descuento del tramo y del mínimo del club, así que no baja con los tramos.
- La comisión y la liquidación se calculan sobre el precio del club, sin el euro. En Supabase, `butacas.precio_venta` es el precio del club.
- El porcentaje anunciado es el del tramo, sobre la entrada. Donde aparece se aclara que el precio incluye 1 € de gestión.
- El detalle de compra desglosa la entrada y la gestión.

## Imágenes para compartir
`img/compartir.png` y `img/compartir-organizadores.png` (1200 × 630).
