import React from 'react';
import logo from '../assets/logo.png';

function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <img
          src={logo}
          alt="HSC ICT Suggestions Logo"
          className="brand-logo"
        />
        <div className="brand-text">
          <span className="brand-name">HSC ICT Suggestions</span>
          <span className="brand-tagline">Success · Excellence · Guidance</span>
        </div>
      </div>

      <nav>
        <div className="header-badge">
          স্মার্ট গাইডলাইন ২০২৫–২৬
        </div>
      </nav>
    </header>
  );
}

export default Header;
