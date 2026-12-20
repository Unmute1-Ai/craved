import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

const allowed = new Set(['discover', 'events', 'signals']);

async function forward(resource: string, request: Request, fetcher: typeof fetch) {
  if (!allowed.has(resource)) return json({ message: 'Unknown community resource.' }, { status: 404 });
  if (!env.CRAVED_COMMUNITY_API_URL || !env.CRAVED_COMMUNITY_API_SECRET) return json({ message: 'Craved Community is not configured yet.' }, { status: 503 });
  const method = request.method;
  if (resource === 'signals' && method !== 'POST') return json({ message: 'Method not allowed.' }, { status: 405 });
  if (resource !== 'signals' && method !== 'GET') return json({ message: 'Method not allowed.' }, { status: 405 });
  const target = new URL(env.CRAVED_COMMUNITY_API_URL.replace(/\/$/, '') + '/' + resource);
  if (method === 'GET') {
    for (const [key, value] of new URL(request.url).searchParams) if (['interest', 'presence', 'cursor', 'limit'].includes(key)) target.searchParams.set(key, value);
  }
  const body = method === 'POST' ? await request.json().catch(() => null) : undefined;
  if (method === 'POST' && (!body || typeof body !== 'object' || typeof body.profileId !== 'string')) return json({ message: 'A valid profileId is required.' }, { status: 400 });
  try {
    const upstream = await fetcher(target, { method, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + env.CRAVED_COMMUNITY_API_SECRET }, ...(body ? { body: JSON.stringify(body) } : {}) });
    const data = await upstream.json().catch(() => ({ message: 'Community service returned an unreadable response.' }));
    return json(data, { status: upstream.status });
  } catch {
    return json({ message: 'Craved Community is temporarily unavailable.' }, { status: 502 });
  }
}

export const GET: RequestHandler = ({ params, request, fetch }) => forward(params.resource, request, fetch);
export const POST: RequestHandler = ({ params, request, fetch }) => forward(params.resource, request, fetch);