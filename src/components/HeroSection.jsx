import React from 'react';
import './HeroSection.css';

const HeroSection = ({ personal }) => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content fade-in-up">
          <h1 className="hero-name">{personal.name}</h1>
          <p className="hero-tagline">{personal.tagline}</p>
          <blockquote className="hero-philosophy">
            "{personal.philosophy}"
          </blockquote>
        </div>
        <div className="hero-scroll-indicator">
          <span>↓</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
