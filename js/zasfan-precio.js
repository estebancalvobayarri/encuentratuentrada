/* ZasFan · tramos y precio final, compartidos por todas las páginas.
   Un partido no se muestra al aficionado hasta que entra en el primer tramo. El panel del club sí ve los que están por salir.
   Precio del club: taquilla menos el descuento del tramo, sin bajar del mínimo del club. De ahí salen la comisión y lo que cobra el club.
   Precio final: el del club más GESTION por entrada. Es el que ve y paga el aficionado; se desglosa en el detalle de compra. */
const TRAMOS=[{h:48,d:20},{h:24,d:35},{h:3,d:50}]; /* h: horas que faltan cuando empieza · d: % de descuento sobre la entrada */
const GESTION=1;
const r50=v=>Math.round(v*2)/2;
/* Tramo en el que está un partido según las horas que faltan; -1 si todavía no ha salido a la venta */
const tramoDe=horas=>TRAMOS.filter(t=>horas<=t.h).length-1;
const dtoDe=horas=>{const t=tramoDe(horas);return t<0?0:TRAMOS[t].d};
const precioClub=(taquilla,dto,minimo=0)=>Math.min(taquilla,Math.max(minimo,Math.round(taquilla*(100-dto))/100));
const precioFinal=club=>club+GESTION;
