import React from "react";
import {
  Github,
  Linkedin,
  Mail,
  Briefcase,
  Sparkles,
} from "lucide-react";
import "./compo.css";
import profilePhoto from "/profile.JPG"; // Importez votre photo

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <Sparkles size={16} className="badge-icon" />
              Développeur Full Stack
            </div>
            <h2 className="hero-title">
              Salut, je suis{" "}
              <span className="gradient-text">AMRANI Heitem</span>
            </h2>
            <p className="hero-description">
              Je crée des applications web et mobiles modernes et performantes
              avec passion et expertise. Spécialisé en React, Node.js ,Flutter
              et les technologies cloud.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">
                <Mail size={20} className="btn-icon" />
                Me contacter
              </a>
              <a href="#projects" className="btn-secondary">
                <Briefcase size={20} className="btn-icon" />
                Mes projets
              </a>
            </div>
            <div className="hero-social">
              {[
                {
                  Icon: Github,
                  link: "https://github.com/amraniheitem",
                  label: "GitHub",
                  delay: "0s",
                  external: true,
                },
                {
                  Icon: Linkedin,
                  link: "https://www.linkedin.com/in/amrani-heitem-4b57b2292",
                  label: "LinkedIn",
                  delay: "0.1s",
                  external: true,
                },
                {
                  Icon: Mail,
                  link: "mailto:amraniheitem@gmail.com",
                  label: "Email",
                  delay: "0.2s",
                  external: false,
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target={social.external ? "_blank" : "_self"}
                  rel={social.external ? "noopener noreferrer" : ""}
                  className="social-link"
                  style={{ animationDelay: social.delay }}
                  aria-label={social.label}
                >
                  <social.Icon size={24} className="social-icon" />
                </a>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-container">
              <div className="visual-background" />
              <div className="small-profile-container">
                <img 
                  src={profilePhoto} 
                  alt="AMRANI Heitem"
                  className="small-profile-photo"
                  width="50"
                  height="50"
                />
                <div className="small-photo-glow" />
              </div>
              <div className="visual-effect top-right" />
              <div className="visual-effect bottom-left" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;