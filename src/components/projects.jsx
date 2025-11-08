import React, { useState } from 'react';
import { Briefcase, Database, Server, Cpu, Code, Globe, Brain, Smartphone, Laptop, SmartphoneCharging, ChevronDown, ChevronUp } from 'lucide-react';

const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: 'LearnHub Backend GraphQL',
      description: 'Backend moderne avec GraphQL pour une plateforme éducative, incluant l\'authentification, les cours et le suivi des progrès',
      tech: ['JavaScript', 'GraphQL', 'Node.js', 'MongoDB'],
      icon: Brain,
      link: 'https://github.com/amraniheitem/learnhub-backend-graphql'
    },
    {
      title: 'MediaPro Backend REST',
      description: 'API REST complète pour une application média avec gestion des utilisateurs, contenus et médias',
      tech: ['JavaScript', 'Express.js', 'REST API', 'MongoDB'],
      icon: Server,
      link: 'https://github.com/amraniheitem/back-end-of-mediapro'
    },
    {
      title: 'MediaPro Mobile Backend',
      description: 'Backend spécialisé pour application mobile avec optimisation des performances et notifications push',
      tech: ['JavaScript', 'Node.js', 'Firebase', 'WebSockets'],
      icon: Smartphone,
      link: 'https://github.com/amraniheitem/back-end-mobile-mediapro'
    },
    {
      title: 'MediaPro Desktop Frontend',
      description: 'Application desktop React pour la gestion de contenu média avec interface utilisateur moderne',
      tech: ['React', 'JavaScript', 'Electron', 'Tailwind CSS'],
      icon: Laptop,
      link: 'https://github.com/amraniheitem/desktop-mediapro'
    },
    {
      title: 'MediaPro Mobile App',
      description: 'Application mobile Flutter pour la consommation de contenu média avec design responsive',
      tech: ['Flutter', 'Dart', 'Firebase', 'REST API'],
      icon: SmartphoneCharging,
      link: 'https://github.com/amraniheitem/mediapro'
    },
    {
      title: 'Location Product Frontend',
      description: 'Frontend React pour une plateforme de location de produits avec système de réservation',
      tech: ['React', 'JavaScript', 'Context API', 'CSS3'],
      icon: Globe,
      link: 'https://github.com/amraniheitem/location-product-front'
    },
    {
      title: 'Location Produit Backend',
      description: 'API REST pour système de location avec gestion des produits, utilisateurs et transactions',
      tech: ['JavaScript', 'Express.js', 'MongoDB', 'JWT'],
      icon: Database,
      link: 'https://github.com/amraniheitem/location-produit'
    },
    {
      title: 'YOLO Object Detection',
      description: 'Détection d\'objets en temps réel avec YOLOv3 sur flux vidéo ESP32-CAM pour applications IoT',
      tech: ['Python', 'OpenCV', 'YOLOv3', 'ESP32'],
      icon: Cpu,
      link: 'https://github.com/amraniheitem/yolov3_object_detection'
    },
    {
      title: 'Star Event Backend',
      description: 'Backend pour application de gestion d\'événements avec billetterie et réservations',
      tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
      icon: Server,
      link: 'https://github.com/amraniheitem/desktop-star-event-back-end'
    },
    {
      title: 'Nebtha Data Science',
      description: 'Projet de data science avec analyse de données et modèles prédictifs',
      tech: ['Python', 'Pandas', 'Scikit-learn', 'Data Analysis'],
      icon: Brain,
      link: 'https://github.com/amraniheitem/nebthaDataScience'
    },
    {
      title: 'Nebta Application',
      description: 'Application web complète avec fonctionnalités sociales et gestion de contenu',
      tech: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      icon: Code,
      link: 'https://github.com/amraniheitem/nebta'
    }
  ];

  // Sélectionner les projets à afficher
  const displayedProjects = showAll ? projects : projects.slice(0, 4);

  const openProject = (link) => {
    window.open(link, '_blank');
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <div className="header-icon">
            <Briefcase size={32} className="icon" />
          </div>
          <h3 className="section-title">Mes Projets</h3>
        </div>
        
        <div className="projects-grid">
          {displayedProjects.map((project, index) => {
            const Icon = project.icon || Code;
            return (
              <div
                key={index}
                className="project-card"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => openProject(project.link)}
              >
                <div className="card-background" />
                <div className="card-content">
                  <div className="card-header">
                    <div className="icon-container">
                      <Icon size={24} className="card-icon" />
                    </div>
                    <h4 className="card-title">{project.title}</h4>
                  </div>
                  <p className="card-description">
                    {project.description}
                  </p>
                  <div className="tech-tags">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="tech-tag"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-link">
                    Voir sur GitHub →
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bouton Voir Plus / Voir Moins */}
        {projects.length > 4 && (
          <div className="show-more-container">
            <button 
              className="show-more-btn"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? (
                <>
                  <ChevronUp size={20} />
                  Voir moins
                </>
              ) : (
                <>
                  <ChevronDown size={20} />
                  Voir plus de projets ({projects.length - 4})
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;