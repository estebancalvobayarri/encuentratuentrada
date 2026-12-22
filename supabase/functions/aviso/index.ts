/* Formulario «Avísame» de la portada: alta con confirmación por email, y baja.
   La contraseña del buzón va en el secreto SMTP_PASS de Supabase, nunca en el código. */
import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@7';

const BUZON = 'acuerdos@zasfan.es';
const WEB = 'https://zasfan.es/';
const ORIGENES = ['https://zasfan.es', 'https://www.zasfan.es'];
const DEPORTES = ['Todos los deportes', 'Fútbol', 'Baloncesto', 'Balonmano', 'Fútbol sala', 'Voleibol', 'Fútbol femenino', 'Hockey patines'];
const MAX_POR_VISITANTE = 5; // por hora
const MAX_TOTAL = 60; // por hora, para que nadie use el buzón para enviar correo masivo

const CLAVE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const db = createClient(Deno.env.get('SUPABASE_URL')!, CLAVE);

async function huellaDe(ip: string) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(CLAVE + ip));
  return Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
}

const pedirConfirmacion = (email: string, deporte: string, clave: string, pass: string) =>
  nodemailer.createTransport({
    host: 'smtp.hostinger.com', port: 465, secure: true, auth: { user: BUZON, pass },
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10000,
  }).sendMail({
    from: { name: 'ZasFan', address: BUZON },
    to: { name: '', address: email },
    subject: 'Confirma tu aviso de ZasFan',
    text: `Hola:\n\nHas pedido que te avisemos cuando bajen los precios (${deporte}).\n\n` +
      `Confirma tu email aquí:\n${WEB}?confirmar=${clave}\n\n` +
      `Si no has sido tú, no hagas nada y no te escribiremos.\n` +
      `Para borrar tus datos:\n${WEB}?baja=${clave}\n\nZasFan\n`,
  });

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
    if (texto.length > 2000) return responder(413, false, 'Demasiado largo');
    d = JSON.parse(texto);
    if (!d || typeof d !== 'object' || Array.isArray(d)) throw new Error();
  } catch {
    return responder(400, false, 'Datos no válidos');
  }

  if (d.accion === 'confirmar' || d.accion === 'baja') {
    const clave = String(d.clave ?? '');
    if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(clave)) return responder(400, false, 'Enlace no válido');
    const { data, error } = d.accion === 'baja'
      ? await db.from('avisos').delete().eq('clave', clave).select('id')
      : await db.from('avisos').update({ confirmado_en: new Date().toISOString() }).eq('clave', clave).select('id');
    if (error) {
      console.error(error.message);
      return responder(500, false, 'No se puede guardar');
    }
    return data.length ? responder(200, true) : responder(404, false, 'Ese enlace ya no existe');
  }

  if (d._honey) return responder(200, true);
  const email = typeof d.email === 'string' ? d.email.trim().toLowerCase() : '';
  const deporte = String(d.deporte ?? '');
  if (email.length > 160 || !/^[^\s@<>(),;:"\p{C}]+@[^\s@<>(),;:"\p{C}]+\.[^\s@<>(),;:"\p{C}]+$/u.test(email) || !DEPORTES.includes(deporte)) {
    return responder(422, false, 'Email o deporte no válidos');
  }
  const pass = Deno.env.get('SMTP_PASS');
  if (!pass) {
    console.error('Falta SMTP_PASS');
    return responder(503, false, 'Avisos no disponibles');
  }

  const hace1h = new Date(Date.now() - 3600_000).toISOString();
  await db.from('avisos').update({ huella: null }).lt('creado_en', hace1h).not('huella', 'is', null);
  const huella = await huellaDe((req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim());
  const { data: recientes, error: errorLeer } = await db.from('avisos').select('huella').gte('creado_en', hace1h).limit(MAX_TOTAL);
  if (errorLeer) {
    console.error(errorLeer.message);
    return responder(500, false, 'No se puede guardar');
  }
  if (recientes.length >= MAX_TOTAL || recientes.filter((r) => r.huella === huella).length >= MAX_POR_VISITANTE) {
    return responder(429, false, 'Demasiadas altas');
  }

  // Si ya estaba apuntado no se repite el email ni se dice: así nadie averigua quién está en la lista.
  const { data: nuevo, error } = await db.from('avisos')
    .upsert({ email, deporte, huella }, { onConflict: 'email,deporte', ignoreDuplicates: true }).select('id, clave').maybeSingle();
  if (error) {
    console.error(error.message);
    return responder(500, false, 'No se puede guardar');
  }
  if (!nuevo) return responder(200, true);
  try {
    await pedirConfirmacion(email, deporte, nuevo.clave, pass);
  } catch (e) {
    console.error(`Aviso ${nuevo.id} sin email de confirmación: ${(e as Error).message}`);
    await db.from('avisos').delete().eq('id', nuevo.id); // para que pueda volver a intentarlo
    return responder(502, false, 'No se pudo enviar el email');
  }
  await db.from('avisos').update({ enviado_en: new Date().toISOString() }).eq('id', nuevo.id);
  return responder(200, true);
});
