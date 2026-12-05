const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export function fetchPosts({ category = '', search = '' } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.set('category', category);
  if (search) params.set('search', search);
  const query = params.toString() ? `?${params.toString()}` : '';
  return request(`/posts.php${query}`);
}

export function fetchPostBySlug(slug) {
  return request(`/post.php?slug=${encodeURIComponent(slug)}`);
}

export function fetchCategories() {
  return request('/categories.php');
}

export function createPost(payload) {
  return request('/posts.php', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updatePost(id, payload) {
  return request('/posts.php', {
    method: 'PUT',
    body: JSON.stringify({ id, ...payload }),
  });
}

export function deletePost(id) {
  return request(`/posts.php?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function submitContact(payload) {
  return request('/contact.php', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
