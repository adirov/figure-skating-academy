// Accepts a review from the site form and stores it as "pending" for moderation.
// Limit: one review per phone number and per browser every 7 days, at most 3 per network (IP) every 7 days.
import { cors, json, db, sha256 } from '../_shared/common.ts';

const WEEK = 7 * 24 * 3600 * 1000;
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const cleanBody = (v: unknown) => (typeof v === 'string' ? v.replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+/g, ' ').trim() : '');
const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function normPhone(raw: string) {
  let d = raw.replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('8')) d = '7' + d.slice(1);
  if (d.length === 10 && d.startsWith('7')) d = '7' + d;
  return d.length >= 10 && d.length <= 15 ? d : '';
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json(405, { error: 'method' });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json(400, { error: 'bad_json' }); }

  // Bots: hidden field filled in, or the form sent within 4 seconds of opening.
  if (clean(b.hp, 100)) return json(200, { ok: true });
  if (typeof b.t === 'number' && b.t < 4000) return json(400, { error: 'too_fast' });

  const name = clean(b.name, 60);
  const role = b.role === 'student' ? 'student' : b.role === 'parent' ? 'parent' : '';
  const program = clean(b.program, 60) || null;
  const rating = Number(b.rating);
  const body = cleanBody(b.body);
  const phone = clean(b.phone, 30);
  const phoneNorm = normPhone(phone);
  const lang = b.lang === 'en' ? 'en' : 'ru';
  const clientId = typeof b.client_id === 'string' && uuidRe.test(b.client_id) ? b.client_id : null;

  const bad: string[] = [];
  if (name.length < 2) bad.push('name');
  if (!role) bad.push('role');
  if (!(rating >= 1 && rating <= 5 && Number.isInteger(rating))) bad.push('rating');
  if (body.length < 20 || body.length > 1500) bad.push('body');
  if (!phoneNorm) bad.push('phone');
  if (b.consent !== true) bad.push('consent');
  if (bad.length) return json(400, { error: 'invalid', fields: bad });

  const sb = db();
  const { data: cfg } = await sb.from('review_settings').select('ip_salt').eq('id', 1).single();
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('cf-connecting-ip') || '';
  const ipHash = ip ? await sha256(cfg!.ip_salt + ip) : null;
  const since = new Date(Date.now() - WEEK).toISOString();

  // One per phone or browser per week (rejected reviews count too).
  const ors = [`phone_norm.eq.${phoneNorm}`];
  if (clientId) ors.push(`client_id.eq.${clientId}`);
  const { data: last } = await sb.from('reviews').select('created_at').or(ors.join(',')).gte('created_at', since).order('created_at', { ascending: false }).limit(1);
  if (last && last.length) {
    const next = new Date(new Date(last[0].created_at).getTime() + WEEK).toISOString();
    return json(429, { error: 'weekly_limit', next });
  }
  if (ipHash) {
    const { count } = await sb.from('reviews').select('id', { count: 'exact', head: true }).eq('ip_hash', ipHash).gte('created_at', since);
    if ((count ?? 0) >= 3) return json(429, { error: 'network_limit' });
  }

  const { error } = await sb.from('reviews').insert({ name, role, program, rating, body, lang, phone, phone_norm: phoneNorm, client_id: clientId, ip_hash: ipHash });
  if (error) return json(500, { error: 'save' });
  return json(200, { ok: true });
});
