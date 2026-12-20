import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => json({
  service: 'Craved Identity',
  independent: true,
  configured: Boolean(env.CRAVED_IDENTITY_API_URL && env.CRAVED_IDENTITY_API_SECRET)
});
