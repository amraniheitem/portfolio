import React from 'react';
import { User, Zap } from 'lucide-react';

const About = () => {
  const skills = [
    'Html', 'Css', 'JavaScript', 'React', 'Dart', 'Flutter', 'Node.js', 'Figma',
    'Python', 'Sql', 'MongoDB', 'Docker', 'Git', 'API REST', 'GraphQL'
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <div className="icon-wrapper">
            <User size={32} className="icon" />
          </div>
          <h3 className="section-title">À propos</h3>
        </div>
        <div className="about-content">
          <div className="about-text">
            <div className="text-card">
              <p className="description">
                Passionné par le développement web et mobile depuis plus de 2 ans, je transforme des idées 
                en solutions digitales élégantes et performantes.
              </p>
            </div>
            <div className="text-card">
              <p className="description">
                Mon approche combine créativité technique et méthodologie agile pour livrer 
                des projets qui dépassent les attentes.
              </p>
            </div>
          </div>
          <div className="skills-section">
            <h4 className="skills-title">
              <Zap size={24} className="skills-icon" />
              Compétences
            </h4>
            <div className="skills-container">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="skill-item"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;