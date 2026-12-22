import { env } from 'cloudflare:workers';

export async function countLikes(slug: string): Promise<number> {
  const row = await env.LIKES_DB.prepare('SELECT COUNT(*) AS n FROM likes WHERE slug = ?')
    .bind(slug)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

/** Likes the post for this visitor, or unlikes it if they already had. */
export async function toggleLike(slug: string, fingerprint: string) {
  const insert = await env.LIKES_DB.prepare(
    'INSERT OR IGNORE INTO likes (slug, fingerprint) VALUES (?, ?)',
  )
    .bind(slug, fingerprint)
    .run();

  const hasLiked = insert.meta.changes > 0;
  if (!hasLiked) {
    await env.LIKES_DB.prepare('DELETE FROM likes WHERE slug = ? AND fingerprint = ?')
      .bind(slug, fingerprint)
      .run();
  }

  return { likes: await countLikes(slug), hasLiked };
}
