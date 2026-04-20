import { NavLink, Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
import './Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { to: '/', label: 'Home' },
      { to: '/reserve', label: 'Reserve' },
      { to: '/admin', label: 'Admin' },
      { to: '/login', label: 'Login' },
      { to: '/register', label: 'Register' },
    ],
    []
  );

  return (
    <header className="rr-header">
      <div className="rr-header__inner">
        <Link className="rr-header__brand" to="/" onClick={() => setIsOpen(false)}>
          <span className="rr-header__logo" aria-hidden="true">
            RR
          </span>
          <span className="rr-header__title">Restaurant Reservations</span>
        </Link>

        <button
          type="button"
          className="rr-header__burger"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="rr-header__burgerLines" aria-hidden="true" />
        </button>

        <nav className={`rr-header__nav ${isOpen ? 'is-open' : ''}`} aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `rr-header__link ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
