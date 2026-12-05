import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          DevFolio
        </Link>

        <nav aria-label="Main Navigation">
          <ul className="nav-links">
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog">Blog</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
            <li>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
              >
                {theme === 'light' ? 'Dark' : 'Light'}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
