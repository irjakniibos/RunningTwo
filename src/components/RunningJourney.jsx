import React from 'react';
import './RunningJourney.css';

const RunningJourney = ({ journey }) => {
  return (
    <section className="section running-journey">
      <div className="container">
        <h2 className="section-title">{journey.title}</h2>
        
        <div className="journey-timeline">
          {journey.story.map((phase, index) => (
            <div 
              key={index} 
              className="journey-phase fade-in-up"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="phase-marker">
                <div className="phase-dot"></div>
                <div className="phase-line"></div>
              </div>
              
              <div className="phase-content card">
                <div className="phase-header">
                  <h3 className="phase-title">{phase.phase}</h3>
                  <span className="phase-year">{phase.year}</span>
                </div>
                <p className="phase-description">{phase.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RunningJourney;
