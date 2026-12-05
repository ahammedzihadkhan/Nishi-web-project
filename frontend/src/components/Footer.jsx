import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>&copy; {new Date().getFullYear()} DevFolio &mdash; Web Development Course Project</p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          <a href="/sitemap.xml" target="_blank" rel="noreferrer">
            Sitemap
          </a>
        </div>
      </div>
    </footer>
  );
}
