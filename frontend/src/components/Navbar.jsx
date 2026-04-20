import { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Tables', path: '/tables' },
    { name: 'Reservations', path: '/reserve' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`dineease-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          Dine<span className="logo-accent">Ease</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links-desktop">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.name}
              <span className="nav-link-indicator"></span>
            </NavLink>
          ))}
        </div>

        {/* Right side buttons */}
        <div className="nav-buttons-desktop">
          {user ? (
            <>
              <span className="user-welcome" style={{ marginRight: '1rem', color: 'var(--text-light)', opacity: 0.8 }}>
                Hi, {user.name}
              </span>
              <button onClick={handleLogout} className="btn btn-outline" style={{ cursor: 'pointer' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn btn-filled">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Hamburger Menu Icon */}
        <button
          className="hamburger-menu"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <div className={`hamburger-bar ${isOpen ? 'open' : ''}`}></div>
          <div className={`hamburger-bar ${isOpen ? 'open' : ''}`}></div>
          <div className={`hamburger-bar ${isOpen ? 'open' : ''}`}></div>
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="mobile-menu"
          >
            <div className="mobile-nav-links">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className="mobile-nav-link"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="mobile-nav-buttons">
                {user ? (
                  <button onClick={handleLogout} className="btn btn-outline mobile-btn" style={{ width: '100%', cursor: 'pointer' }}>
                    Logout ({user.name})
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="btn btn-outline mobile-btn" onClick={() => setIsOpen(false)}>
                      Login
                    </Link>
                    <Link to="/register" className="btn btn-filled mobile-btn" onClick={() => setIsOpen(false)}>
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
