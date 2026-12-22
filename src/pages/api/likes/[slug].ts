import type { APIRoute } from 'astro';
import { countLikes, toggleLike } from '../../../lib/likes';

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const GET: APIRoute = async ({ params }) => {
  const { slug } = params;
  if (!slug) return json({ error: 'Slug is required' }, 400);

  try {
    return json({ slug, likes: await countLikes(slug) });
  } catch (error) {
    console.error('Error fetching likes:', error);
    return json({ error: 'Failed to fetch likes' }, 500);
  }
};

export const POST: APIRoute = async ({ params, request }) => {
  const { slug } = params;
  if (!slug) return json({ error: 'Slug is required' }, 400);

  let fingerprint: unknown;
  try {
    ({ fingerprint } = await request.json());
  } catch {
    return json({ error: 'Invalid JSON body' }, 400);
  }
  if (typeof fingerprint !== 'string' || !fingerprint) {
    return json({ error: 'Fingerprint is required' }, 400);
  }

  try {
    const result = await toggleLike(slug, fingerprint);
    return json({ slug, ...result });
  } catch (error) {
    console.error('Error toggling like:', error);
    return json({ error: 'Failed to toggle like' }, 500);
  }
};
