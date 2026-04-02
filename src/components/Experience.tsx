import React from 'react';
import content from '../data/content.json';
import './Experience.css';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      <div className="experience-list">
        {content.experience.map((exp, index) => (
          <div key={index} className="experience-item animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
            <div className="experience-header">
              <h3 className="experience-title">{exp.title}</h3>
              <span className="experience-date">{exp.date}</span>
            </div>
            <p className="experience-desc">{exp.description}</p>
            <ul className="experience-bullets">
              {exp.bullets.map((bullet, idx) => (
                <li key={idx}>
                  <span className="bullet-dash">-</span> {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
