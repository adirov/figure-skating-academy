// Moderation API for the hidden page /reviews/moderation/. Every call needs the moderation password.
import { cors, json, db, sha256 } from '../_shared/common.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json(405, { error: 'method' });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json(400, { error: 'bad_json' }); }

  const sb = db();
  const { data: cfg } = await sb.from('review_settings').select('admin_key_hash').eq('id', 1).single();
  if (typeof b.key !== 'string' || (await sha256(b.key)) !== cfg!.admin_key_hash) {
    await new Promise((r) => setTimeout(r, 800));
    return json(401, { error: 'key' });
  }

  const id = Number(b.id);
  switch (b.action) {
    case 'list': {
      const { data, error } = await sb.from('reviews')
        .select('id, created_at, name, role, program, rating, body, lang, status, phone, moderated_at, reply')
        .order('created_at', { ascending: false }).limit(300);
      if (error) return json(500, { error: 'load' });
      return json(200, { items: data });
    }
    case 'set': {
      if (!['pending', 'approved', 'rejected'].includes(b.status as string)) return json(400, { error: 'status' });
      const patch: Record<string, unknown> = { status: b.status, moderated_at: new Date().toISOString() };
      if (typeof b.reply === 'string') patch.reply = b.reply.trim().slice(0, 1000) || null;
      const { error } = await sb.from('reviews').update(patch).eq('id', id);
      return error ? json(500, { error: 'save' }) : json(200, { ok: true });
    }
    case 'delete': {
      const { error } = await sb.from('reviews').delete().eq('id', id);
      return error ? json(500, { error: 'delete' }) : json(200, { ok: true });
    }
    default:
      return json(400, { error: 'action' });
  }
});
