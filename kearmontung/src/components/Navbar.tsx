import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // If on home page, use anchor scroll. If on another page, navigate to home + anchor.
  const navLink = (hash: string, label: string) => {
    if (isHome) {
      return (
        <a href={hash} onClick={() => setIsOpen(false)}>{label}</a>
      );
    }
    return (
      <Link to={`/${hash}`} onClick={() => setIsOpen(false)}>{label}</Link>
    );
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          Kearmontung<span className="logo-accent">.</span>
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <li>{navLink('#services', 'Services')}</li>
          <li>{navLink('#about', 'About')}</li>
          <li>{navLink('#package', 'Pricing')}</li>
          <li>{navLink('#faq', 'FAQ')}</li>
          <li>{navLink('#testimoni', 'Testimonials')}</li>
          <li>
            <Link to="/portfolio" className="navbar-cta" onClick={() => setIsOpen(false)}>
              Portfolio
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
