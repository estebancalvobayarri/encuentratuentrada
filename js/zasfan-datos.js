/* ZasFan · datos de demostración compartidos por index, comprar y clubes.
   Convenios SUPUESTOS para la maqueta: ningún club ha firmado nada todavía.
   Cada equipo se identifica con una camiseta plana de colores aproximados, sin escudos ni patrocinadores.
   Los nombres pertenecen a sus clubes. Revisar con un abogado antes de publicar en abierto. */
const ESC_DIR='img/equipos/';
const LIGA_DIR='img/ligas/';
const ligaLogo=(c,h=22)=>c&&c.cl?`<img class="liga" src="${LIGA_DIR}${c.cl}" alt="${c.comp}" height="${h}" style="height:${h}px;width:auto;vertical-align:middle" loading="lazy">`:'';

/* Clubes socios (los que ceden entradas a ZasFan) */
const CLUBS={
  vcf:{n:'Valencia',corto:'Valencia',s:'futbol',comp:'LaLiga EA Sports',e:'valencia.svg',w:'Estadio de Mestalla',ciudad:'Valencia'},
  lud:{n:'Levante',corto:'Levante',s:'futbol',comp:'LaLiga EA Sports',e:'levante.svg',w:'Estadi Ciutat de València',ciudad:'Valencia'},
  vil:{n:'Villarreal',corto:'Villarreal',s:'futbol',comp:'LaLiga EA Sports',e:'villarreal.svg',w:'Estadio de la Cerámica',ciudad:'Vila-real'},
  elc:{n:'Elche',corto:'Elche',s:'futbol',comp:'LaLiga EA Sports',e:'elche.svg',w:'Estadio Martínez Valero',ciudad:'Elche'},
  cas:{n:'Castellón',corto:'Castellón',s:'futbol',comp:'LaLiga Hypermotion',e:'castellon.svg',w:'Estadio Castalia',ciudad:'Castellón'},
  vbc:{n:'Valencia Basket',corto:'Valencia Basket',s:'baloncesto',comp:'Liga Endesa',e:'valencia-basket.svg',w:'Roig Arena',ciudad:'Valencia'},
  /* Equipos femeninos en categoría nacional, temporada 2026-27 (confirmado en ligaf.es, BeSoccer y feb.es, dic. 2026) */
  vcff:{n:'Valencia Fem.',corto:'Valencia Fem.',s:'futfem',comp:'Liga F',cl:'liga-f.png',e:'fem/valencia-fem.svg',w:'Estadio Antonio Puchades',ciudad:'Paterna',fem:true},
  ludf:{n:'Levante Fem.',corto:'Levante Fem.',s:'futfem',comp:'Primera Federación Femenina',cl:'primera-federacion-femenina.png',e:'fem/levante-fem.svg',w:'Ciudad Deportiva de Buñol',ciudad:'Buñol',fem:true},
  vilf:{n:'Villarreal Fem.',corto:'Villarreal Fem.',s:'futfem',comp:'Primera Federación Femenina',cl:'primera-federacion-femenina.png',e:'fem/villarreal-fem.svg',w:'Ciudad Deportiva del Villarreal',ciudad:'Vila-real',fem:true},
  pen:{n:'Peñíscola FS',corto:'Peñíscola FS',s:'futsal',comp:'Liga Prime Futsal',cl:'liga-prime-futsal.png',clh:13,fs:true,e:'fs/peniscola.svg',w:'Pabellón Municipal de Peñíscola',ciudad:'Peñíscola'},
  alz:{n:'Alzira FS',corto:'Alzira FS',s:'futsal',comp:'Segunda División Futsal',cl:'segunda-division-futsal.svg',clh:30,fs:true,e:'fs/alzira.svg',w:'Pabellón Municipal de Alzira',ciudad:'Alzira'},
  vbcf:{n:'Valencia Basket Fem.',corto:'Valencia Basket Fem.',s:'baloncesto',comp:'Liga Femenina Endesa',cl:'liga-femenina-endesa.png',clh:18,e:'fem/valencia-basket-fem.svg',w:'Roig Arena',ciudad:'Valencia',fem:true}
};

/* Rivales que visitan a los socios */
const RIVALES={
  rma:{n:'Real Madrid',e:'realmadrid.svg'},
  sev:{n:'Sevilla',e:'sevilla.svg'},
  ath:{n:'Athletic',e:'athletic.svg'},
  bet:{n:'Betis',e:'betis.svg'},
  spo:{n:'Sporting',e:'sporting.svg'},
  cor:{n:'Córdoba',e:'cordoba.svg'},
  rmb:{n:'Real Madrid',e:'realmadrid-baloncesto.svg'},
  uni:{n:'Unicaja',e:'unicaja.svg'},
  fcb:{n:'Barcelona',e:'barcelona.svg'},
  atm:{n:'Atlético Madrid',e:'atlmadrid.svg'},
  cel:{n:'Celta',e:'celta.svg'},
  osa:{n:'Osasuna',e:'osasuna.svg'},
  alm:{n:'Almería',e:'almeria.svg'},
  /* rivales de fútbol sala */
  epm:{n:'Murcia FS',e:'fs/elpozo-murcia.svg'},
  bfs:{n:'Barcelona',e:'fs/barca-futsal.svg'},
  jim:{n:'Cartagena FS',e:'fs/jimbee-cartagena.svg'},
  lgf:{n:'Leganés FS',e:'fs/leganes-fs.svg'},
  gas:{n:'Ibiza FS',e:'fs/gasifred-atletico.svg'},
  /* rivales de los equipos femeninos */
  rmaf:{n:'Real Madrid Fem.',e:'fem/realmadrid-fem.svg'},
  fcbf:{n:'Barcelona Fem.',e:'fem/barcelona-fem.svg'},
  athf:{n:'Athletic Fem.',e:'fem/athletic-fem.svg'},
  osaf:{n:'Osasuna Fem.',e:'fem/osasuna-fem.svg'},
  fcbb:{n:'Barcelona B Fem.',e:'fem/barcelona-b-fem.svg'},
  rmab:{n:'Real Madrid B Fem.',e:'fem/realmadrid-b-fem.svg'},
  rsob:{n:'Real Sociedad B Fem.',e:'fem/realsociedad-b-fem.svg'},
  zgz:{n:'Zaragoza Fem.',e:'fem/casademont-zaragoza-fem.svg'}
};

/* Partidos de ejemplo con entradas en ZasFan. inH = horas hasta el partido desde que se abre la página.
   o = precio de taquilla (estimación), max = descuento máximo del último tramo, seats = entradas con descuento. */
const PARTIDOS=[
  {s:'futbol',hk:'vcf',ak:'rma',inH:2.4,o:55,max:40,seats:60,cap:140},
  {s:'baloncesto',hk:'vbc',ak:'rmb',inH:3.6,o:35,max:40,seats:12,cap:60},
  {s:'futbol',hk:'lud',ak:'sev',inH:5.5,o:30,max:45,seats:70,cap:120},
  {s:'futbol',hk:'vil',ak:'ath',inH:21,o:42,max:40,seats:50,cap:120},
  {s:'futbol',hk:'elc',ak:'bet',inH:27,o:32,max:40,seats:45,cap:100},
  {s:'baloncesto',hk:'vbc',ak:'uni',inH:31,o:28,max:40,seats:25,cap:60},
  {s:'futbol',hk:'cas',ak:'spo',inH:45,o:20,max:45,seats:80,cap:120},
  {s:'futbol',hk:'cas',ak:'cor',inH:150,o:18,max:45,seats:90,cap:120},
  {s:'futbol',hk:'vcf',ak:'fcb',inH:76,o:60,max:35,seats:40,cap:140},
  {s:'futbol',hk:'vil',ak:'atm',inH:98,o:48,max:35,seats:45,cap:120},
  {s:'futbol',hk:'lud',ak:'cel',inH:122,o:28,max:45,seats:65,cap:120},
  {s:'futbol',hk:'elc',ak:'osa',inH:140,o:26,max:45,seats:55,cap:100},
  {s:'futbol',hk:'cas',ak:'alm',inH:70,o:20,max:45,seats:60,cap:120},
  /* fútbol sala · precios de taquilla estimados */
  {s:'futsal',hk:'pen',ak:'epm',inH:4.5,o:12,max:45,seats:40,cap:70},
  {s:'futsal',hk:'alz',ak:'lgf',inH:24,o:6,max:45,seats:35,cap:50},
  {s:'futsal',hk:'pen',ak:'bfs',inH:74,o:15,max:40,seats:45,cap:70},
  {s:'futsal',hk:'alz',ak:'gas',inH:124,o:6,max:45,seats:35,cap:50},
  {s:'futsal',hk:'pen',ak:'jim',inH:170,o:12,max:45,seats:45,cap:70},
  /* femenino · precios de taquilla estimados */
  {s:'futfem',hk:'vcff',ak:'fcbf',inH:3.2,o:12,max:50,seats:45,cap:80},
  {s:'baloncesto',hk:'vbcf',ak:'zgz',inH:7,o:12,max:40,seats:35,cap:70},
  {s:'futfem',hk:'ludf',ak:'osaf',inH:22,o:6,max:50,seats:40,cap:60},
  {s:'futfem',hk:'vilf',ak:'rmab',inH:26,o:6,max:50,seats:40,cap:60},
  {s:'futfem',hk:'vcff',ak:'rmaf',inH:52,o:14,max:50,seats:50,cap:80},
  {s:'futfem',hk:'vilf',ak:'rsob',inH:100,o:6,max:50,seats:45,cap:60},
  {s:'futfem',hk:'ludf',ak:'fcbb',inH:118,o:6,max:50,seats:45,cap:60},
  {s:'futfem',hk:'vcff',ak:'athf',inH:146,o:10,max:50,seats:50,cap:80}
].map(p=>({...p,h:CLUBS[p.hk].n,a:RIVALES[p.ak].n,w:CLUBS[p.hk].w,he:CLUBS[p.hk].e,ae:RIVALES[p.ak].e}));

/* Camiseta como <img>; si no hay archivo, iniciales en un círculo */
function crest(file,name,size,cls=''){
  if(file)return `<img class="esc ${cls}" src="${ESC_DIR}${file}" alt="Camiseta de ${name}" width="${size}" height="${size}" loading="lazy" style="width:${size}px;height:${size}px;object-fit:contain">`;
  const ini=name.split(/\s+/).filter(w=>/^[A-ZÁÉÍÓÚ]/.test(w)).map(w=>w[0]).join('').slice(0,2);
  return `<span class="esc ini ${cls}" style="width:${size}px;height:${size}px;border-radius:50%;display:inline-grid;place-items:center;background:#E6E9FB;color:#3A50C2;font:800 ${Math.round(size*.36)}px 'Bricolage Grotesque',sans-serif">${ini}</span>`;
}
function proximoDe(k){return PARTIDOS.filter(p=>p.hk===k).sort((a,b)=>a.inH-b.inH)[0]}
