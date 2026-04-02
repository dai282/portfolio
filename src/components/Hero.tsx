import React from 'react';
import content from '../data/content.json';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-content animate-fade-in">
        <h1 className="hero-title">
          <span className="text-type">new</span> <span className="text-function">Developer</span>(
          <span className="text-string">"{content.personalInfo.name}"</span>
          );
        </h1>
        <p className="hero-subtitle">
          import {'{'} <span className="text-type">SoftwareEngineer</span>, <span className="text-type">ProblemSolver</span> {'}'} from <span className="text-string">'./dai-nguyen'</span>;
        </p>
        <div className="hero-cta">
          <a href="#experience" className="btn btn-primary">explore_projects()</a>
          <a href={content.personalInfo.github} target="_blank" rel="noreferrer" className="btn btn-secondary">view_github()</a>
        </div>
      </div>
      <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <img src="/profile.jpg" alt="Dai Nguyen" className="hero-image" />
      </div>
    </section>
  );
};

export default Hero;
