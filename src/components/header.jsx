import React from 'react';
import { Moon, Sun } from 'lucide-react';
import './compo.css'
const Header = ({ darkMode, setDarkMode }) => {
  return (
  <header className="header">
  <nav className="nav-container">
    <h1 className="logo">HeitemDEV</h1>
    <div className="nav-links">
      <a href="#about" className="nav-link">À propos</a>
      <a href="#projects" className="nav-link">Projets</a>
      <a href="#contact" className="nav-link">Contact</a>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? '☀️' : '🌙'}
      </button>
    </div>
  </nav>
</header>
  );
};

export default Header;