import React from 'react';
import content from '../data/content.json';

const About: React.FC = () => {
  return (
    <section id="about" className="section">
      <h2 className="section-title">AboutMe</h2>
      <div className="about-content animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <p className="about-text" style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.8', color: 'var(--text-primary)' }}>
          {content.about.summary}
        </p>
        <p className="about-text" style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.8', color: 'var(--text-primary)' }}>
          {content.about.origin}
        </p>
        <p className="about-text" style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-primary)' }}>
          {content.about.interests}
        </p>
      </div>
    </section>
  );
};

export default About;
