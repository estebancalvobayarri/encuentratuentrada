/* ZasFan · datos de demostración compartidos por index, comprar y clubes.
   Convenios SUPUESTOS para la maqueta: ningún club ha firmado nada todavía.
   Los escudos pertenecen a sus clubes. Revisar con un abogado antes de publicar en abierto. */
const ESC_DIR='img/escudos/';
const LIGA_DIR='img/ligas/';
const ligaLogo=(c,h=22)=>c&&c.cl?`<img class="liga" src="${LIGA_DIR}${c.cl}" alt="${c.comp}" height="${h}" style="height:${h}px;width:auto;vertical-align:middle" loading="lazy">`:'';

/* Clubes socios (los que ceden entradas a ZasFan) */
const CLUBS={
  vcf:{n:'Valencia CF',corto:'Valencia',s:'futbol',comp:'LaLiga EA Sports',e:'valencia.png',w:'Estadio de Mestalla',ciudad:'Valencia'},
  lud:{n:'Levante UD',corto:'Levante',s:'futbol',comp:'LaLiga EA Sports',e:'levante.png',w:'Estadi Ciutat de València',ciudad:'Valencia'},
  vil:{n:'Villarreal CF',corto:'Villarreal',s:'futbol',comp:'LaLiga EA Sports',e:'villarreal.png',w:'Estadio de la Cerámica',ciudad:'Vila-real'},
  elc:{n:'Elche CF',corto:'Elche',s:'futbol',comp:'LaLiga EA Sports',e:'elche.png',w:'Estadio Martínez Valero',ciudad:'Elche'},
  cas:{n:'CD Castellón',corto:'Castellón',s:'futbol',comp:'LaLiga Hypermotion',e:'castellon.png',w:'Estadio Castalia',ciudad:'Castellón'},
  vbc:{n:'Valencia Basket',corto:'Valencia Basket',s:'baloncesto',comp:'Liga Endesa',e:'valencia-basket.png',w:'Roig Arena',ciudad:'Valencia'},
  /* Equipos femeninos en categoría nacional, temporada 2026-27 (confirmado en ligaf.es, BeSoccer y feb.es, dic. 2026) */
  vcff:{n:'Valencia CF Femenino',corto:'Valencia CF Fem.',s:'futfem',comp:'Liga F',cl:'liga-f.png',e:'fem/valencia-fem.png',w:'Estadio Antonio Puchades',ciudad:'Paterna',fem:true},
  ludf:{n:'Levante UD Femenino',corto:'Levante UD Fem.',s:'futfem',comp:'Primera Federación Femenina',cl:'primera-federacion-femenina.png',e:'fem/levante-fem.png',w:'Ciudad Deportiva de Buñol',ciudad:'Buñol',fem:true},
  vilf:{n:'Villarreal CF Femenino',corto:'Villarreal CF Fem.',s:'futfem',comp:'Primera Federación Femenina',cl:'primera-federacion-femenina.png',e:'fem/villarreal-fem.png',w:'Ciudad Deportiva del Villarreal',ciudad:'Vila-real',fem:true},
  pen:{n:'Servigroup Peñíscola',corto:'Peñíscola FS',s:'futsal',comp:'Liga Prime Futsal',cl:'liga-prime-futsal.png',clh:13,fs:true,e:'fs/peniscola.png',w:'Pabellón Municipal de Peñíscola',ciudad:'Peñíscola'},
  alz:{n:'Family Cash Alzira FS',corto:'Alzira FS',s:'futsal',comp:'Segunda División Futsal',cl:'segunda-division-futsal.svg',clh:30,fs:true,e:'fs/alzira.png',w:'Pabellón Municipal de Alzira',ciudad:'Alzira'},
  vbcf:{n:'Valencia Basket Femenino',corto:'Valencia Basket Fem.',s:'baloncesto',comp:'Liga Femenina Endesa',cl:'liga-femenina-endesa.png',clh:18,e:'fem/valencia-basket-fem.png',w:'Roig Arena',ciudad:'Valencia',fem:true}
};

/* Rivales que visitan a los socios */
const RIVALES={
  rma:{n:'Real Madrid',e:'realmadrid.png'},
  sev:{n:'Sevilla FC',e:'sevilla.png'},
  ath:{n:'Athletic Club',e:'athletic.png'},
  bet:{n:'Real Betis',e:'betis.png'},
  spo:{n:'Real Sporting',e:'sporting.png'},
  cor:{n:'Córdoba CF',e:'cordoba.png'},
  rmb:{n:'Real Madrid Baloncesto',e:'realmadrid-baloncesto.png'},
  uni:{n:'Unicaja',e:'unicaja.png'},
  fcb:{n:'FC Barcelona',e:'barcelona.png'},
  atm:{n:'Atlético de Madrid',e:'atlmadrid.png'},
  cel:{n:'RC Celta',e:'celta.png'},
  osa:{n:'CA Osasuna',e:'osasuna.png'},
  alm:{n:'UD Almería',e:'almeria.png'},
  /* rivales de fútbol sala (escudos de rfef.es) */
  epm:{n:'ElPozo Murcia Costa Cálida',e:'fs/elpozo-murcia.png'},
  bfs:{n:'Barça',e:'fs/barca-futsal.png'},
  jim:{n:'Jimbee Cartagena',e:'fs/jimbee-cartagena.png'},
  lgf:{n:'CD Leganés FS',e:'fs/leganes-fs.png'},
  gas:{n:'Gasifred Atlético',e:'fs/gasifred-atletico.png'},
  /* rivales de los equipos femeninos (escudos de ligaf.es, BeSoccer y feb.es) */
  rmaf:{n:'Real Madrid Femenino',e:'fem/realmadrid-fem.png'},
  fcbf:{n:'FC Barcelona Femení',e:'fem/barcelona-fem.png'},
  athf:{n:'Athletic Club Femenino',e:'fem/athletic-fem.png'},
  osaf:{n:'CA Osasuna Femenino',e:'fem/osasuna-fem.png'},
  fcbb:{n:'FC Barcelona B Femení',e:'fem/barcelona-b-fem.png'},
  rmab:{n:'Real Madrid B Femenino',e:'fem/realmadrid-b-fem.png'},
  rsob:{n:'Real Sociedad B Femenino',e:'fem/realsociedad-b-fem.png'},
  zgz:{n:'Casademont Zaragoza',e:'fem/casademont-zaragoza-fem.png'}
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

/* Escudo como <img>; si no hay archivo, iniciales en un círculo */
function crest(file,name,size,cls=''){
  if(file)return `<img class="esc ${cls}" src="${ESC_DIR}${file}" alt="Escudo de ${name}" width="${size}" height="${size}" loading="lazy" style="width:${size}px;height:${size}px;object-fit:contain">`;
  const ini=name.split(/\s+/).filter(w=>/^[A-ZÁÉÍÓÚ]/.test(w)).map(w=>w[0]).join('').slice(0,2);
  return `<span class="esc ini ${cls}" style="width:${size}px;height:${size}px;border-radius:50%;display:inline-grid;place-items:center;background:#E6E9FB;color:#3A50C2;font:800 ${Math.round(size*.36)}px 'Bricolage Grotesque',sans-serif">${ini}</span>`;
}
function proximoDe(k){return PARTIDOS.filter(p=>p.hk===k).sort((a,b)=>a.inH-b.inH)[0]}
