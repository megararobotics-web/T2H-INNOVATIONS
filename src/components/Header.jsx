import React, { useState, useEffect } from 'react';
import './Header.css';
import logoT2H from '../assets/T2h_Logo.webp';
import logoHut from '../assets/hutlabsLogo.webp';

export default function Header({ overlay = false }) {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    handleScroll();
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header ${overlay ? 'header--overlay' : ''} ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        {/* Branding */}
        <div className="header__branding-group">
          <img
            src={logoHut}
            alt="HuT Labs"
            className="header__sublogo"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          {windowWidth > 1078 && (
            <div className="header__branding">
              <h1 className="header__title">T2H INNOVATIONS</h1>
              <span className="header__subtitle">Powered by HuT Labs</span>
            </div>
          )}
        </div>

        {/* Desktop Nav */}
        {windowWidth > 1024 && (
          <nav className="header__nav">
            <ul className="nav__list">
              <li className="nav__item"><a href="/">Home</a></li>
              <li className="nav__item"><a href="/products">Products</a></li>
              <li className="nav__item"><a href="/aboutus">About Us</a></li>
              <li className="nav__item"><a href="/teams">Teams</a></li>
              <li className="nav__item"><a href="/contactus">Contact Us</a></li>
            </ul>
          </nav>
        )}

        {/* Hamburger for tablet/mobile */}
        {windowWidth <= 1024 && (
          <div
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}

        {/* Right Logo */}
        <div className="header__logo-group">
          <img
            src={logoT2H}
            alt="T2H Innovations"
            className="header__logo"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && windowWidth <= 1024 && (
        <nav className="mobile-menu">
          <ul>
            <li><a href="/">Home</a></li>
             <li><a href="/products">Products</a></li>
             <li><a href="/teams">Teams</a></li>
            <li><a href="/aboutus">About Us</a></li>
            <li><a href="/contactus">Contact Us</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
