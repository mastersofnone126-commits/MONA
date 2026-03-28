import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Nav.css';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setScrolled(currentY > 100);
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pages with dark hero images where white text works on transparent bg
  const hasDarkHero = location.pathname === '/' || location.pathname.startsWith('/journal/') || location.pathname === '/about';
  const heroTransparent = !scrolled;
  const navHidden = hidden && !menuOpen;

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleInquireClick = useCallback((e) => {
    e.preventDefault();
    setMenuOpen(false);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [navigate]);

  return (
    <>
      <nav className={`nav ${navHidden ? 'nav--hidden' : ''} ${heroTransparent ? 'nav--hero-transparent' : ''} ${!hasDarkHero && heroTransparent ? 'nav--dark-text' : ''}`}>
        <Link to="/" className="nav-logo">MONA</Link>
        <div className="nav-links">
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/journals" className="nav-link">Journals</Link>
          <Link to="/gallery" className="nav-link">Gallery</Link>
          <Link to="/blog" className="nav-link">Field Notes</Link>
          <a href="/#contact" className="nav-link" onClick={handleInquireClick}>Inquire</a>
        </div>
        <button
          className={`nav-burger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          <Link to="/about" className="mobile-menu-link t-display" onClick={handleLinkClick}>About</Link>
          <Link to="/journals" className="mobile-menu-link t-display" onClick={handleLinkClick}>Journals</Link>
          <Link to="/gallery" className="mobile-menu-link t-display" onClick={handleLinkClick}>Gallery</Link>
          <Link to="/blog" className="mobile-menu-link t-display" onClick={handleLinkClick}>Field Notes</Link>
          <a href="/#contact" className="mobile-menu-link t-display" onClick={handleInquireClick}>Inquire</a>
        </div>
      </div>
    </>
  );
}
