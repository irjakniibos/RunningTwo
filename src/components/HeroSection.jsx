import React, { useState } from 'react';
import './HeroSection.css';

const HeroSection = ({ personal }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content fade-in-up">
          <div className="hero-header">
            <div className="hero-profile-image">
              <img 
                src={personal.profileImage} 
                alt={personal.name}
                loading="eager"
                decoding="async"
                onLoad={() => setImageLoaded(true)}
                className={imageLoaded ? 'loaded' : 'loading'}
              />
              {!imageLoaded && <div className="image-placeholder"></div>}
            </div>
            <h1 className="hero-name">{personal.name}</h1>
          </div>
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
