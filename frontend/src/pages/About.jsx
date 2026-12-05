import { useEffect } from 'react';
import { updatePageMeta } from '../utils/seo';

export default function About() {
  useEffect(() => {
    updatePageMeta({
      title: 'About',
      description: 'Learn about the architecture and technologies behind this web development course project.',
    });
  }, []);

  return (
    <div className="container">
      <article className="article-detail">
        <h1>About This Project</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '1.25rem' }}>
          Built as a Web Development Course Project integrating five core technologies:
        </p>
        <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.6rem' }}>
          <li>
            <strong>React:</strong> Component-based UI with client-side routing (<code>react-router-dom</code>).
          </li>
          <li>
            <strong>JavaScript:</strong> DOM events, theme switching, live filtering, and RegExp form validation.
          </li>
          <li>
            <strong>PHP:</strong> JSON REST API endpoints using PDO prepared statements.
          </li>
          <li>
            <strong>MySQL Database:</strong> Normalized tables for <code>categories</code>, <code>posts</code>, and <code>messages</code>.
          </li>
          <li>
            <strong>SEO:</strong> Semantic HTML5 tags, clean URL slugs, dynamic meta tags, <code>robots.txt</code>, and PHP-generated <code>sitemap.xml</code>.
          </li>
        </ul>
      </article>
    </div>
  );
}
