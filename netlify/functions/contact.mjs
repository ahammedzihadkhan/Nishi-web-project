import { jsonResponse, readStore, writeStore } from './_store.mjs';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  let input;
  try {
    input = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
  }

  const name = String(input.name || '').trim();
  const email = String(input.email || '').trim();
  const message = String(input.message || '').trim();

  if (!name || !email || !message) {
    return jsonResponse({ error: 'All fields (name, email, message) are required.' }, 400);
  }
  if (!EMAIL_REGEX.test(email)) {
    return jsonResponse({ error: 'Please provide a valid email address.' }, 400);
  }
  if (message.length < 10) {
    return jsonResponse({ error: 'Message must be at least 10 characters long.' }, 400);
  }

  const store = readStore();
  const newId = store.messages.reduce((max, m) => Math.max(max, Number(m.id) || 0), 0) + 1;
  store.messages.push({
    id: newId,
    name,
    email,
    message,
    created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
  });
  writeStore(store);

  return jsonResponse({ message: 'Thank you! Your message has been saved.', id: newId }, 201);
};
