import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import { createPost, deletePost, fetchCategories, fetchPosts, updatePost } from '../utils/api';
import { updatePageMeta } from '../utils/seo';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Create / Edit Post form state (CRUD)
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [postForm, setPostForm] = useState({
    title: '',
    category_id: '',
    meta_description: '',
    image_url: '',
    content: '',
  });
  const [formMsg, setFormMsg] = useState('');

  useEffect(() => {
    updatePageMeta({
      title: 'Blog',
      description: 'Browse articles on JavaScript, PHP, MySQL, React, and SEO.',
    });

    fetchCategories()
      .then((data) => {
        const cats = data.categories || [];
        setCategories(cats);
        if (cats.length > 0) {
          setPostForm((prev) => ({ ...prev, category_id: String(cats[0].id) }));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadPosts();
  }, [selectedCategory, searchTerm]);

  function loadPosts() {
    setLoading(true);
    setError('');
    return fetchPosts({ category: selectedCategory, search: searchTerm })
      .then((data) => setPosts(data.posts || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  function openCreateForm() {
    setEditingId(null);
    setFormMsg('');
    setPostForm({
      title: '',
      category_id: categories[0] ? String(categories[0].id) : '',
      meta_description: '',
      image_url: '',
      content: '',
    });
    setShowForm(true);
  }

  function handleEditClick(post) {
    setEditingId(post.id);
    setFormMsg('');
    setPostForm({
      title: post.title,
      category_id: String(post.category_id),
      meta_description: post.meta_description || '',
      image_url: post.image_url || '',
      content: post.content,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDeleteClick(post) {
    if (!window.confirm(`Delete "${post.title}"?`)) return;
    try {
      await deletePost(post.id);
      await loadPosts();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmitPost(e) {
    e.preventDefault();
    setFormMsg('');
    if (!postForm.title.trim() || !postForm.content.trim()) {
      setFormMsg('Title and content are required.');
      return;
    }

    const payload = {
      ...postForm,
      category_id: Number(postForm.category_id),
    };

    try {
      if (editingId) {
        await updatePost(editingId, payload);
      } else {
        await createPost(payload);
      }
      setShowForm(false);
      setEditingId(null);
      await loadPosts();
    } catch (err) {
      setFormMsg(err.message);
    }
  }

  return (
    <div className="container">
      <div className="section-header">
        <h1>Blog Articles</h1>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => (showForm ? setShowForm(false) : openCreateForm())}
        >
          {showForm ? 'Close Form' : '+ New Post'}
        </button>
      </div>

      {showForm && (
        <form className="form-card" style={{ marginBottom: '2rem' }} onSubmit={handleSubmitPost}>
          <h2 style={{ marginBottom: '1rem' }}>
            {editingId ? 'Edit Post' : 'Create New Post'}
          </h2>
          {formMsg && <div className="alert alert-error">{formMsg}</div>}
          <div className="form-group">
            <label htmlFor="post-title">Title</label>
            <input
              id="post-title"
              type="text"
              className="form-control"
              value={postForm.title}
              onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
              placeholder="Article title"
            />
          </div>
          <div className="form-group">
            <label htmlFor="post-category">Category</label>
            <select
              id="post-category"
              className="form-control"
              value={postForm.category_id}
              onChange={(e) => setPostForm({ ...postForm, category_id: e.target.value })}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="post-meta">SEO Meta Description (optional)</label>
            <input
              id="post-meta"
              type="text"
              maxLength={160}
              className="form-control"
              value={postForm.meta_description}
              onChange={(e) => setPostForm({ ...postForm, meta_description: e.target.value })}
              placeholder="Short summary for search engines (max 160 chars)"
            />
          </div>
          <div className="form-group">
            <label htmlFor="post-image">Cover Image URL (optional)</label>
            <input
              id="post-image"
              type="text"
              className="form-control"
              value={postForm.image_url}
              onChange={(e) => setPostForm({ ...postForm, image_url: e.target.value })}
              placeholder="/images/post-js-basics.png or https://..."
            />
          </div>
          <div className="form-group">
            <label htmlFor="post-content">Content</label>
            <textarea
              id="post-content"
              rows="5"
              className="form-control"
              value={postForm.content}
              onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
              placeholder="Write your article... (use ## Heading for sections)"
            />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="submit" className="btn">
              {editingId ? 'Save Changes' : 'Publish Post'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="filters-bar">
        <input
          type="search"
          className="search-input"
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search articles"
        />

        <div className="category-pills" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`pill ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`pill ${selectedCategory === cat.slug ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {loading && <p>Loading articles...</p>}
      {error && <div className="alert alert-error">{error}</div>}
      {!loading && !error && posts.length === 0 && <p>No matching articles found.</p>}

      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        ))}
      </div>
    </div>
  );
}
