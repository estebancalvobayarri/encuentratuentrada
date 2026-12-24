/* ZasFan · datos de demostración compartidos por index, comprar y el panel de clubes.
   Clubes, ciudades, recintos y competiciones son INVENTADOS: ningún club real aparece en la web.
   Cada equipo se identifica con una camiseta plana, sin escudo ni patrocinador. */
const ESC_DIR='img/equipos/';
/* La web no usa logos de ligas. Con permiso, se guardan en esta carpeta y se añade cl:'archivo' (y clh: alto) a cada club. */
const LIGA_DIR='img/ligas/';
const ligaLogo=(c,h=22)=>c&&c.cl?`<img class="liga" src="${LIGA_DIR}${c.cl}" alt="${c.comp}" height="${h}" style="height:${h}px;width:auto;vertical-align:middle" loading="lazy">`:'';

/* Clubes socios (los que ceden entradas a ZasFan) */
const CLUBS={
  mar:{n:'Marbruma',corto:'Marbruma',s:'futbol',comp:'Liga de fútbol',e:'37.svg',w:'Estadio de la Bruma',ciudad:'Marbruma'},
  pcl:{n:'Peñaclara',corto:'Peñaclara',s:'futbol',comp:'Liga de fútbol',e:'29.svg',w:'Campo de Peñaclara',ciudad:'Peñaclara'},
  vdn:{n:'Valdenube',corto:'Valdenube',s:'futbol',comp:'Liga de fútbol',e:'38.svg',w:'Estadio Valdenube',ciudad:'Valdenube'},
  cbr:{n:'Costabrisa',corto:'Costabrisa',s:'futbol',comp:'Liga de fútbol',e:'09.svg',w:'Estadio de la Brisa',ciudad:'Costabrisa'},
  tlu:{n:'Torrelumbre',corto:'Torrelumbre',s:'futbol',comp:'Liga de fútbol',e:'06.svg',w:'Campo de la Torre',ciudad:'Torrelumbre'},
  mbk:{n:'Marbruma Basket',corto:'Marbruma Basket',s:'baloncesto',comp:'Liga de baloncesto',e:'36.svg',w:'Pabellón de la Bruma',ciudad:'Marbruma'},
  /* Equipos femeninos */
  marf:{n:'Marbruma Fem.',corto:'Marbruma Fem.',s:'futfem',comp:'Liga femenina de fútbol',e:'20.svg',w:'Campo Norte de Marbruma',ciudad:'Marbruma',fem:true},
  pclf:{n:'Peñaclara Fem.',corto:'Peñaclara Fem.',s:'futfem',comp:'Liga femenina de fútbol',e:'14.svg',w:'Ciudad Deportiva de Peñaclara',ciudad:'Peñaclara',fem:true},
  vdnf:{n:'Valdenube Fem.',corto:'Valdenube Fem.',s:'futfem',comp:'Liga femenina de fútbol',e:'21.svg',w:'Ciudad Deportiva de Valdenube',ciudad:'Valdenube',fem:true},
  sol:{n:'Solvera FS',corto:'Solvera FS',s:'futsal',comp:'Liga de fútbol sala',fs:true,e:'28.svg',w:'Pabellón de Solvera',ciudad:'Solvera'},
  alt:{n:'Altozar FS',corto:'Altozar FS',s:'futsal',comp:'Liga de fútbol sala',fs:true,e:'22.svg',w:'Pabellón de Altozar',ciudad:'Altozar'},
  mbkf:{n:'Marbruma Basket Fem.',corto:'Marbruma Basket Fem.',s:'baloncesto',comp:'Liga femenina de baloncesto',e:'19.svg',w:'Pabellón de la Bruma',ciudad:'Marbruma',fem:true}
};

/* Rivales que visitan a los socios */
const RIVALES={
  nor:{n:'Nortia',e:'32.svg'},
  rio:{n:'Riozal',e:'33.svg'},
  bru:{n:'Brumales',e:'02.svg'},
  ver:{n:'Verdealba',e:'05.svg'},
  aca:{n:'Acantil',e:'34.svg'},
  sie:{n:'Sierralta',e:'08.svg'},
  norb:{n:'Nortia Basket',e:'31.svg'},
  bah:{n:'Bahíalta Basket',e:'35.svg'},
  lit:{n:'Litoria',e:'04.svg'},
  cvi:{n:'Castroviento',e:'03.svg'},
  nub:{n:'Nubaria',e:'07.svg'},
  rob:{n:'Roblegal',e:'30.svg'},
  dun:{n:'Dunamar',e:'01.svg'},
  /* rivales de fútbol sala */
  hue:{n:'Huertaluz FS',e:'24.svg'},
  litf:{n:'Litoria FS',e:'23.svg'},
  far:{n:'Faroviejo FS',e:'26.svg'},
  lla:{n:'Llanomar FS',e:'27.svg'},
  isl:{n:'Islabruma FS',e:'25.svg'},
  /* rivales de los equipos femeninos */
  norf:{n:'Nortia Fem.',e:'17.svg'},
  litm:{n:'Litoria Fem.',e:'12.svg'},
  bruf:{n:'Brumales Fem.',e:'10.svg'},
  robf:{n:'Roblegal Fem.',e:'15.svg'},
  litb:{n:'Litoria B Fem.',e:'11.svg'},
  norbf:{n:'Nortia B Fem.',e:'16.svg'},
  brub:{n:'Brumales B Fem.',e:'18.svg'},
  cie:{n:'Cierzal Basket Fem.',e:'13.svg'}
};

/* Partidos de ejemplo con entradas en ZasFan. inH = horas hasta el partido desde que se abre la página.
   o = precio de taquilla (estimación), max = descuento máximo del último tramo, seats = entradas con descuento. */
const PARTIDOS=[
  {s:'futbol',hk:'mar',ak:'nor',inH:2.4,o:55,max:40,seats:60,cap:140},
  {s:'baloncesto',hk:'mbk',ak:'norb',inH:3.6,o:35,max:40,seats:12,cap:60},
  {s:'futbol',hk:'pcl',ak:'rio',inH:5.5,o:30,max:45,seats:70,cap:120},
  {s:'futbol',hk:'vdn',ak:'bru',inH:21,o:42,max:40,seats:50,cap:120},
  {s:'futbol',hk:'cbr',ak:'ver',inH:27,o:32,max:40,seats:45,cap:100},
  {s:'baloncesto',hk:'mbk',ak:'bah',inH:31,o:28,max:40,seats:25,cap:60},
  {s:'futbol',hk:'tlu',ak:'aca',inH:45,o:20,max:45,seats:80,cap:120},
  {s:'futbol',hk:'tlu',ak:'sie',inH:150,o:18,max:45,seats:90,cap:120},
  {s:'futbol',hk:'mar',ak:'lit',inH:76,o:60,max:35,seats:40,cap:140},
  {s:'futbol',hk:'vdn',ak:'cvi',inH:98,o:48,max:35,seats:45,cap:120},
  {s:'futbol',hk:'pcl',ak:'nub',inH:122,o:28,max:45,seats:65,cap:120},
  {s:'futbol',hk:'cbr',ak:'rob',inH:140,o:26,max:45,seats:55,cap:100},
  {s:'futbol',hk:'tlu',ak:'dun',inH:70,o:20,max:45,seats:60,cap:120},
  /* fútbol sala · precios de taquilla estimados */
  {s:'futsal',hk:'sol',ak:'hue',inH:4.5,o:12,max:45,seats:40,cap:70},
  {s:'futsal',hk:'alt',ak:'lla',inH:24,o:6,max:45,seats:35,cap:50},
  {s:'futsal',hk:'sol',ak:'litf',inH:74,o:15,max:40,seats:45,cap:70},
  {s:'futsal',hk:'alt',ak:'isl',inH:124,o:6,max:45,seats:35,cap:50},
  {s:'futsal',hk:'sol',ak:'far',inH:170,o:12,max:45,seats:45,cap:70},
  /* femenino · precios de taquilla estimados */
  {s:'futfem',hk:'marf',ak:'litm',inH:3.2,o:12,max:50,seats:45,cap:80},
  {s:'baloncesto',hk:'mbkf',ak:'cie',inH:7,o:12,max:40,seats:35,cap:70},
  {s:'futfem',hk:'pclf',ak:'robf',inH:22,o:6,max:50,seats:40,cap:60},
  {s:'futfem',hk:'vdnf',ak:'norbf',inH:26,o:6,max:50,seats:40,cap:60},
  {s:'futfem',hk:'marf',ak:'norf',inH:52,o:14,max:50,seats:50,cap:80},
  {s:'futfem',hk:'vdnf',ak:'brub',inH:100,o:6,max:50,seats:45,cap:60},
  {s:'futfem',hk:'pclf',ak:'litb',inH:118,o:6,max:50,seats:45,cap:60},
  {s:'futfem',hk:'marf',ak:'bruf',inH:146,o:10,max:50,seats:50,cap:80}
].map(p=>({...p,h:CLUBS[p.hk].n,a:RIVALES[p.ak].n,w:CLUBS[p.hk].w,he:CLUBS[p.hk].e,ae:RIVALES[p.ak].e}));

/* Partidos de ejemplo de otros deportes, sin ficha de club */
const OTROS=[
  {s:'balonmano',h:'BM Ciudad',a:'BM Costa',w:'Pabellón Norte',inH:1.2,o:12,max:50,seats:8,cap:50},
  {s:'voleibol',h:'Vóley Ciudad',a:'CV Ribera',w:'Pabellón Universitario',inH:0.7,o:8,max:50,seats:5,cap:40},
  {s:'hockey',h:'HC Ciudad',a:'CP Mar',w:'Pista Municipal',inH:6,o:9,max:45,seats:16,cap:40},
  {s:'balonmano',h:'BM Ciudad B',a:'BM Río',w:'Pabellón Norte',inH:54,o:8,max:50,seats:30,cap:40}
];

/* Precio de cada zona respecto al de referencia: de la más cara a la más barata */
const ZONA_F=[1.3,1,.7];

/* Camiseta como <img>; si no hay archivo, iniciales en un círculo */
function crest(file,name,size,cls=''){
  if(file)return `<img class="esc ${cls}" src="${ESC_DIR}${file}" alt="Camiseta de ${name}" width="${size}" height="${size}" loading="lazy" style="width:${size}px;height:${size}px;object-fit:contain">`;
  const ini=name.split(/\s+/).filter(w=>/^[A-ZÁÉÍÓÚ]/.test(w)).map(w=>w[0]).join('').slice(0,2);
  return `<span class="esc ini ${cls}" style="width:${size}px;height:${size}px;border-radius:50%;display:inline-grid;place-items:center;background:#E6E9FB;color:#3A50C2;font:800 ${Math.round(size*.36)}px 'Bricolage Grotesque',sans-serif">${ini}</span>`;
}
function proximoDe(k){return PARTIDOS.filter(p=>p.hk===k).sort((a,b)=>a.inH-b.inH)[0]}
