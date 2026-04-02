import React from 'react';
import content from '../data/content.json';
import './Skills.css';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {Object.entries(content.technicalSkills).map(([category, skills], index) => (
          <div key={index} className="skill-category animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
            <h3 className="skill-category-title">{category}</h3>
            <div className="skill-tags">
              {skills.map((skill, idx) => (
                <span key={idx} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
