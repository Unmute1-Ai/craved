import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

const allowed = new Set(['register', 'session']);

export const POST: RequestHandler = async ({ params, request, fetch }) => {
  const action = params.action;
  if (!allowed.has(action)) return json({ message: 'Unknown identity action.' }, { status: 404 });
  if (!env.CRAVED_IDENTITY_API_URL || !env.CRAVED_IDENTITY_API_SECRET) return json({ message: 'Craved Identity is not configured yet.' }, { status: 503 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ message: 'A valid JSON body is required.' }, { status: 400 });
  try {
    const target = env.CRAVED_IDENTITY_API_URL.replace(/\/$/, '') + '/' + action;
    const upstream = await fetch(target, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + env.CRAVED_IDENTITY_API_SECRET }, body: JSON.stringify(body) });
    const data = await upstream.json().catch(() => ({ message: 'Identity service returned an unreadable response.' }));
    return json(data, { status: upstream.status });
  } catch {
    return json({ message: 'Craved Identity is temporarily unavailable.' }, { status: 502 });
  }
};