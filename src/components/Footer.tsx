import React from 'react';
import './Footer.css';
import content from '../data/content.json';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <span className="status-item main-branch">main*</span>
        <span className="status-item error-count">0 errors</span>
        <span className="status-item warning-count">0 warnings</span>
      </div>
      <div className="footer-right">
        <span className="status-item">UTF-8</span>
        <span className="status-item">LF</span>
        <span className="status-item">TypeScript React</span>
        <span className="status-item">{content.personalInfo.name}</span>
      </div>
    </footer>
  );
};

export default Footer;
