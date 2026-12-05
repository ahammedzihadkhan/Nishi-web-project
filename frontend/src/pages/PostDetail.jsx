import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchPostBySlug } from '../utils/api';
import { updatePageMeta } from '../utils/seo';

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    fetchPostBySlug(slug)
      .then((data) => {
        setPost(data.post);
        updatePageMeta({
          title: data.post.title,
          description: data.post.meta_description,
          image: data.post.image_url,
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container">
        <p>Loading article...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container">
        <div className="alert alert-error">{error || 'Article not found.'}</div>
        <Link to="/blog">&larr; Back to Blog</Link>
      </div>
    );
  }

  const wordCount = post.content ? post.content.trim().split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));
  const blocks = post.content ? post.content.split(/\n\n+/) : [];

  return (
    <div className="container">
      <p style={{ marginBottom: '1rem' }}>
        <Link to="/blog">&larr; Back to Blog</Link>
      </p>

      <article className="article-detail">
        <div className="card-meta">
          <span className="badge">{post.category_name}</span>
          <span>
            <time dateTime={post.created_at}>
              {new Date(post.created_at).toLocaleDateString()}
            </time>
            {' '}&bull; {readTime} min read
          </span>
        </div>

        <h1>{post.title}</h1>
        <p style={{ color: 'var(--muted)' }}>{post.meta_description}</p>

        <img
          src={post.image_url || '/images/post-js-basics.png'}
          alt={post.title}
          className="article-cover"
        />

        <div className="article-body">
          {blocks.map((block, idx) =>
            block.startsWith('## ') ? (
              <h2 key={idx}>{block.replace(/^##\s+/, '')}</h2>
            ) : (
              <p key={idx}>{block}</p>
            )
          )}
        </div>
      </article>
    </div>
  );
}
