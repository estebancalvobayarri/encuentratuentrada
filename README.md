# ZasFan · encuentratuentrada

Maqueta web de ZasFan: entradas oficiales de última hora para eventos deportivos. Los clubes ceden las butacas que no van a vender y el precio baja por tramos a medida que se acerca el partido. No es reventa.

## Páginas
- `index.html`: portada para aficionados, con los clubes socios, el ticker de partidos y el mapa de recintos.
- `comprar.html`: lista de partidos, ficha con escudos, curva de precio y compra de demostración. Acepta `?d=futbol` (deporte) y `?club=vcf` (club socio).
- `clubes.html`: página para clubes.
- `panel-clubes.html`: maqueta del panel privado de clubes (resumen, partidos y cupos, ceder entradas con plantilla CSV, liquidaciones, equipo y acceso). Datos de ejemplo, nada se guarda. Acepta `?club=lud`.
- `inicio-clasica.html`: versión anterior de la portada.

## Datos de ejemplo
Los clubes socios, los rivales y los partidos están en `js/zasfan-datos.js`. Los escudos están en `img/escudos/`.

Socios supuestos para la demo: Valencia CF, Levante UD, Villarreal CF, Elche CF, CD Castellón y Valencia Basket. En fútbol sala: Servigroup Peñíscola (Liga Prime Futsal) y Family Cash Alzira FS (Segunda División Futsal); escudos y logos de rfef.es.

Equipos femeninos (temporada 2026-27, confirmado en ligaf.es, BeSoccer y feb.es): Valencia CF Femenino (Liga F), Levante UD Femenino y Villarreal CF Femenino (Primera Federación Femenina) y Valencia Basket Femenino (Liga Femenina Endesa). Escudos en `img/escudos/fem/` y logos de las ligas en `img/ligas/`.

**Aviso:** los convenios son supuestos, los precios son estimaciones y los escudos pertenecen a cada club. Usar escudos de clubes reales en una web pública es un tema legal (marcas) que debe revisar un abogado antes de difundirla.
