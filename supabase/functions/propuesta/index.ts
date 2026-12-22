/* Formulario «Pide una propuesta» de clubes.html.
   Guarda cada propuesta en la tabla «propuestas» y avisa por email a acuerdos@zasfan.es.
   La contraseña del buzón va en el secreto SMTP_PASS de Supabase, nunca en el código. */
import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@7';

const BUZON = 'acuerdos@zasfan.es';
const ORIGENES = ['https://zasfan.es', 'https://www.zasfan.es'];
const MAX_POR_VISITANTE = 5; // por hora
const MAX_TOTAL = 60; // por hora, para que nadie pueda inundar el buzón

const CLAVE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const db = createClient(Deno.env.get('SUPABASE_URL')!, CLAVE);

/* Una línea: sin saltos ni caracteres de control, para que nadie pueda inyectar cabeceras */
const linea = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, max) : '';

async function huellaDe(ip: string) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(CLAVE + ip));
  return Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
}

type Propuesta = { club: string; deporte: string; persona: string; email: string; partidos: string };

async function avisar(id: number, p: Propuesta) {
  const pass = Deno.env.get('SMTP_PASS');
  if (!pass) return console.error(`Propuesta ${id} guardada sin aviso: falta SMTP_PASS`);
  try {
    await nodemailer.createTransport({
      host: 'smtp.hostinger.com', port: 465, secure: true, auth: { user: BUZON, pass },
      connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 20000,
    }).sendMail({
      from: { name: 'ZasFan web', address: BUZON },
      to: BUZON,
      replyTo: p.email,
      subject: `Propuesta para ${p.club}`,
      text: `Club: ${p.club}\nDeporte: ${p.deporte}\nNombre y cargo: ${p.persona}\nEmail: ${p.email}\n\n` +
        `Partidos que cuesta llenar:\n${p.partidos}\n\n--\nEnviado desde zasfan.es/clubes.html\n`,
    });
    const { error } = await db.from('propuestas').update({ avisado_en: new Date().toISOString() }).eq('id', id);
    if (error) console.error(`Propuesta ${id} avisada, sin marcar: ${error.message}`);
  } catch (e) {
    console.error(`Propuesta ${id} guardada sin aviso: ${(e as Error).message}`);
  }
}

Deno.serve(async (req) => {
  const origen = req.headers.get('origin') ?? '';
  const permitido = ORIGENES.includes(origen);
  const cabeceras: Record<string, string> = { 'Content-Type': 'application/json; charset=utf-8', Vary: 'Origin', 'Cache-Control': 'no-store' };
  if (permitido) cabeceras['Access-Control-Allow-Origin'] = origen;
  const responder = (status: number, success: boolean, message = '') =>
    new Response(JSON.stringify({ success, message }), { status, headers: cabeceras });

  if (!permitido) return responder(403, false, 'Origen no permitido');
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { ...cabeceras, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'content-type' } });
  }
  if (req.method !== 'POST') return responder(405, false, 'Método no permitido');

  let d: Record<string, unknown>;
  try {
    const texto = await req.text();
    if (texto.length > 20000) return responder(413, false, 'Demasiado largo');
    d = JSON.parse(texto);
    if (!d || typeof d !== 'object' || Array.isArray(d)) throw new Error();
  } catch {
    return responder(400, false, 'Datos no válidos');
  }
  if (d._honey) return responder(200, true);

  const p: Propuesta = {
    club: linea(d['Club'], 120),
    deporte: linea(d['Deporte'], 40),
    persona: linea(d['Nombre y cargo'], 120),
    email: linea(d['email'], 160),
    partidos: typeof d['Partidos que cuesta llenar'] === 'string'
      ? d['Partidos que cuesta llenar'].replaceAll('\0', '').trim().slice(0, 3000) : '',
  };
  if (!p.club || !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/.test(p.email)) {
    return responder(422, false, 'Falta el club o el email');
  }

  const hace1h = new Date(Date.now() - 3600_000).toISOString();
  await db.from('propuestas').update({ huella: null }).lt('creada_en', hace1h).not('huella', 'is', null);
  const huella = await huellaDe((req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim());
  const { data: recientes, error: errorLeer } = await db.from('propuestas').select('huella').gte('creada_en', hace1h).limit(MAX_TOTAL);
  if (errorLeer) {
    console.error(errorLeer.message);
    return responder(500, false, 'No se puede guardar');
  }
  if (recientes.length >= MAX_TOTAL || recientes.filter((r) => r.huella === huella).length >= MAX_POR_VISITANTE) {
    return responder(429, false, 'Demasiados envíos');
  }

  const { data, error } = await db.from('propuestas').insert({ ...p, huella }).select('id').single();
  if (error) {
    console.error(error.message);
    return responder(500, false, 'No se puede guardar');
  }
  // La propuesta ya está a salvo: el aviso sale en segundo plano y el club no espera.
  // @ts-ignore EdgeRuntime existe en Supabase
  EdgeRuntime.waitUntil(avisar(data.id, p));
  return responder(200, true);
});
