import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => json({
  service: 'Craved Community',
  independent: true,
  configured: Boolean(env.CRAVED_COMMUNITY_API_URL && env.CRAVED_COMMUNITY_API_SECRET)
});
