import { jsonResponse, readStore, writeStore } from './_store.mjs';

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  const url = new URL(req.url);

  if (req.method === 'GET') {
    const category = (url.searchParams.get('category') || '').trim();
    const search = (url.searchParams.get('search') || '').trim().toLowerCase();

    const store = readStore();
    const catMap = Object.fromEntries(store.categories.map((c) => [c.id, c]));

    const posts = store.posts
      .map((post) => {
        const cat = catMap[post.category_id] || { name: 'General', slug: 'general' };
        return {
          ...post,
          category_name: cat.name,
          category_slug: cat.slug,
        };
      })
      .filter((post) => {
        if (category && category !== 'all' && post.category_slug !== category) {
          return false;
        }
        if (search) {
          const hay = `${post.title} ${post.meta_description}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      })
      .sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id);

    return jsonResponse({ posts });
  }

  if (req.method === 'POST') {
    let input;
    try {
      input = await req.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
    }

    const title = String(input.title || '').trim();
    const categoryId = Number(input.category_id || 0);
    let metaDescription = String(input.meta_description || '').trim();
    let imageUrl = String(input.image_url || '').trim();
    const content = String(input.content || '').trim();

    if (!title || categoryId <= 0 || !content) {
      return jsonResponse({ error: 'Title, category_id, and content are required.' }, 400);
    }
    if (!metaDescription) metaDescription = content.slice(0, 155);
    if (!imageUrl) imageUrl = '/images/post-js-basics.png';

    const slugBase = title.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
    const slug = `${slugBase || 'post'}-${Math.random().toString(36).slice(2, 6)}`;

    const store = readStore();
    const newId = store.posts.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;
    store.posts.push({
      id: newId,
      category_id: categoryId,
      title,
      slug,
      meta_description: metaDescription,
      image_url: imageUrl,
      content,
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
    });
    writeStore(store);

    return jsonResponse({ message: 'Post created successfully.', id: newId, slug }, 201);
  }

  if (req.method === 'PUT') {
    let input;
    try {
      input = await req.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
    }

    const id = Number(input.id || 0);
    const title = String(input.title || '').trim();
    const categoryId = Number(input.category_id || 0);
    let metaDescription = String(input.meta_description || '').trim();
    let imageUrl = String(input.image_url || '').trim();
    const content = String(input.content || '').trim();

    if (id <= 0 || !title || categoryId <= 0 || !content) {
      return jsonResponse({ error: 'id, title, category_id, and content are required.' }, 400);
    }
    if (!metaDescription) metaDescription = content.slice(0, 155);
    if (!imageUrl) imageUrl = '/images/post-js-basics.png';

    const store = readStore();
    const target = store.posts.find((p) => Number(p.id) === id);
    if (!target) {
      return jsonResponse({ error: 'Post not found.' }, 404);
    }

    target.category_id = categoryId;
    target.title = title;
    target.meta_description = metaDescription;
    target.image_url = imageUrl;
    target.content = content;
    writeStore(store);

    return jsonResponse({ message: 'Post updated successfully.' });
  }

  if (req.method === 'DELETE') {
    let id = Number(url.searchParams.get('id') || 0);
    if (id <= 0) {
      try {
        const input = await req.json();
        id = Number(input.id || 0);
      } catch {
        // ignore
      }
    }

    if (id <= 0) {
      return jsonResponse({ error: 'Valid post id is required.' }, 400);
    }

    const store = readStore();
    const before = store.posts.length;
    store.posts = store.posts.filter((p) => Number(p.id) !== id);
    if (store.posts.length === before) {
      return jsonResponse({ error: 'Post not found.' }, 404);
    }
    writeStore(store);

    return jsonResponse({ message: 'Post deleted successfully.' });
  }

  return jsonResponse({ error: 'Method not allowed.' }, 405);
};
