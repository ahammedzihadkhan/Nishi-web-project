import { jsonResponse, readStore } from './_store.mjs';

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'GET') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  const store = readStore();
  const categories = [...store.categories].sort((a, b) => a.name.localeCompare(b.name));
  return jsonResponse({ categories });
};
