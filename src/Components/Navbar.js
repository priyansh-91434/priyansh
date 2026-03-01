import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const toggle = () => setOpen(!open);
  const close = () => setOpen(false);

  return (
    <nav className="app-navbar">
      <div className="brand">
        <Link to="/" onClick={close}>MyApp</Link>
      </div>

      <button
        className="menu-btn"
        onClick={toggle}
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        <span className="hamburger">{open ? '✖' : '☰'}</span>
      </button>

      <div className={`nav-links ${open ? 'open' : ''}`}>
        {/** Define only route names here and loop to render links */}
        {['Home', 'Faculty', 'Calculator', 'Nested', 'Counter', 'Modern', 'Parent', 'Textexample', 'Textexample2', 'AdditionContext', 'ThemeToggle'].map((name) => {
          const path = name === 'Home' ? '/' : `/${name}`;
          const isActive = location.pathname === path;
          return (
            <Link
              key={name}
              className={isActive ? 'nav-link active' : 'nav-link'}
              to={path}
              onClick={close}
            >
              {name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;