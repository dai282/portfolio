import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-logo">
        <span className="logo-icon"></span>
        <span className="logo-text">Portfolio - Dai Nguyen</span>
      </div>
      <nav className="header-nav">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
      </nav>
    </header>
  );
};

export default Header;
