/* ZasFan · precio final, compartido por todas las páginas.
   Precio del club: taquilla menos el descuento del tramo, sin bajar del mínimo del club. De ahí salen la comisión y lo que cobra el club.
   Precio final: el del club más GESTION por entrada. Es el único precio que se anuncia al aficionado; se desglosa en el detalle de compra. */
const GESTION=1;
const r50=v=>Math.round(v*2)/2;
const precioFinal=precioClub=>precioClub+GESTION;
/* Descuento que se puede anunciar: el del precio final frente a taquilla, redondeado hacia abajo para no prometer de más */
const descuentoReal=(taquilla,final)=>Math.max(0,Math.floor((1-final/taquilla)*100+1e-9));
