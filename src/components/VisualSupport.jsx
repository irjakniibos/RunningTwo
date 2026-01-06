import React from 'react';
import './VisualSupport.css';

const VisualSupport = ({ visualData, contact }) => {
  // Menghitung max value untuk scaling
  const maxMileage = Math.max(...visualData.monthlyMileage.map(m => m.distance));
  const maxPace = Math.max(...visualData.paceProgress.map(p => p.pace));

  return (
    <section className="section visual-support">
      <div className="container">
        <h2 className="section-title">Progres Visual</h2>
        
        <div className="visuals-grid">
          {/* Monthly Mileage Chart */}
          <div className="visual-card card fade-in-up">
            <h3 className="visual-title">Mileage Bulanan (2024)</h3>
            <div className="chart-container">
              <div className="bar-chart">
                {visualData.monthlyMileage.map((data, index) => (
                  <div key={index} className="bar-wrapper">
                    <div 
                      className="bar"
                      style={{
                        height: `${(data.distance / maxMileage) * 100}%`,
                        animationDelay: `${index * 0.05}s`
                      }}
                    >
                      <span className="bar-value">{data.distance}</span>
                    </div>
                    <span className="bar-label">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="chart-note">Total: {visualData.monthlyMileage.reduce((sum, m) => sum + m.distance, 0)} km</p>
          </div>

          {/* Pace Progress Chart */}
          <div className="visual-card card fade-in-up" style={{animationDelay: '0.2s'}}>
            <h3 className="visual-title">Tren Pace</h3>
            <div className="chart-container">
              <div className="line-chart">
                <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--accent)" />
                      <stop offset="100%" stopColor="var(--accent-subtle)" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid lines */}
                  <line x1="0" y1="50" x2="400" y2="50" stroke="var(--border)" strokeWidth="1" />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="var(--border)" strokeWidth="1" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="var(--border)" strokeWidth="1" />
                  
                  {/* Line */}
                  <polyline
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="3"
                    points={visualData.paceProgress.map((data, index) => {
                      const x = (index / (visualData.paceProgress.length - 1)) * 400;
                      const y = 180 - ((data.pace / maxPace) * 150);
                      return `${x},${y}`;
                    }).join(' ')}
                    className="pace-line"
                  />
                  
                  {/* Points */}
                  {visualData.paceProgress.map((data, index) => {
                    const x = (index / (visualData.paceProgress.length - 1)) * 400;
                    const y = 180 - ((data.pace / maxPace) * 150);
                    return (
                      <g key={index}>
                        <circle cx={x} cy={y} r="5" fill="var(--accent)" className="pace-point" />
                        <text 
                          x={x} 
                          y={y - 10} 
                          textAnchor="middle" 
                          fill="var(--text-secondary)"
                          fontSize="12"
                        >
                          {data.pace}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div className="chart-labels">
                {visualData.paceProgress.map((data, index) => (
                  <span key={index} className="label-item">{data.period}</span>
                ))}
              </div>
            </div>
            <p className="chart-note">Pace dalam menit/km (semakin rendah semakin baik)</p>
          </div>
        </div>

        {/* Strava Link */}
        <div className="strava-cta fade-in-up" style={{animationDelay: '0.4s'}}>
          <p className="strava-text">Lihat data lengkap di Strava</p>
          <a 
            href={contact.strava} 
            target="_blank" 
            rel="noopener noreferrer"
            className="strava-button"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169"/>
            </svg>
            View on Strava
          </a>
        </div>
      </div>
    </section>
  );
};

export default VisualSupport;
