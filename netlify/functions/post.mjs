import { jsonResponse, readStore } from './_store.mjs';

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'GET') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  const url = new URL(req.url);
  const slug = (url.searchParams.get('slug') || '').trim();
  if (!slug) {
    return jsonResponse({ error: 'Post slug is required.' }, 400);
  }

  const store = readStore();
  const catMap = Object.fromEntries(store.categories.map((c) => [c.id, c]));
  const post = store.posts.find((p) => p.slug === slug);

  if (!post) {
    return jsonResponse({ error: 'Post not found.' }, 404);
  }

  const cat = catMap[post.category_id] || { name: 'General', slug: 'general' };
  return jsonResponse({
    post: {
      ...post,
      category_name: cat.name,
      category_slug: cat.slug,
    },
  });
};
