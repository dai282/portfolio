import React from 'react';
import content from '../data/content.json';
import './Experience.css'; // Reusing experience styles for consistency

const Education: React.FC = () => {
  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>
      
      <h3 style={{color: 'var(--text-function)', marginBottom: '1.5rem', fontFamily: 'monospace'}}>// Academic</h3>
      <div className="experience-list animate-fade-in">
        {content.education.map((edu, index) => (
          <div key={index} className="experience-item">
            <div className="experience-header">
              <h3 className="experience-title">{edu.degree}</h3>
              <span className="experience-date">{edu.duration}</span>
            </div>
            <p className="experience-desc">{edu.institution} | {edu.majors}</p>
            <ul className="experience-bullets">
              <li><span className="bullet-dash">-</span> {edu.achievements}</li>
            </ul>
          </div>
        ))}
      </div>

      <h3 style={{color: 'var(--text-function)', marginTop: '2.5rem', marginBottom: '1.5rem', fontFamily: 'monospace'}}>// Extracurricular</h3>
      <div className="experience-list animate-fade-in">
        {content.extracurricular.map((extra, index) => (
          <div key={`extra-${index}`} className="experience-item">
            <div className="experience-header">
              <h3 className="experience-title">{extra.title}</h3>
              <span className="experience-date">{extra.duration}</span>
            </div>
            <p className="experience-desc">{extra.organization}</p>
            <ul className="experience-bullets">
              {extra.bullets.map((bullet, idx) => (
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

export default Education;
