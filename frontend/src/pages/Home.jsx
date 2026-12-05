import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { fetchPosts } from '../utils/api';
import { updatePageMeta } from '../utils/seo';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    updatePageMeta({
      title: 'Home',
      description:
        'DevFolio is a simple full-stack blog and portfolio built with React, JavaScript, PHP, MySQL, and SEO.',
      image: '/images/hero-workspace.png',
    });

    fetchPosts()
      .then((data) => setPosts((data.posts || []).slice(0, 3)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-grid">
          <div>
            <h1>Simple Full-Stack Web Dev Project</h1>
            <p>
              A clean blog &amp; portfolio built for a web development course using{' '}
              <strong>React</strong>, <strong>JavaScript</strong>, <strong>PHP</strong>,{' '}
              <strong>MySQL</strong>, and <strong>SEO</strong> best practices.
            </p>
            <div className="hero-actions">
              <Link to="/blog" className="btn">
                Browse Articles
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Me
              </Link>
            </div>
          </div>

          <img
            src="/images/hero-workspace.png"
            alt="Developer workspace with laptop and code"
            className="hero-image"
          />
        </div>
      </section>

      <section aria-labelledby="latest-posts-heading">
        <div className="section-header">
          <h2 id="latest-posts-heading">Latest Articles</h2>
          <Link to="/blog">View all posts &rarr;</Link>
        </div>

        {loading && <p>Loading articles...</p>}
        {error && (
          <div className="alert alert-error">
            Could not load posts from PHP API ({error}). Make sure the PHP server and MySQL are running.
          </div>
        )}
        {!loading && !error && posts.length === 0 && (
          <p>No posts found. Import backend/database.sql to seed sample articles.</p>
        )}

        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
