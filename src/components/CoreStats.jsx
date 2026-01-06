import React from 'react';
import './CoreStats.css';

const CoreStats = ({ stats }) => {
  return (
    <section className="section core-stats">
      <div className="container">
        <h2 className="section-title">Statistik Inti</h2>
        
        <div className="stats-grid">
          <div className="stat-card card fade-in-up">
            <div className="stat-icon">📊</div>
            <div className="stat-value">{stats.totalDistance.toLocaleString()}</div>
            <div className="stat-label">Total Kilometer</div>
          </div>

          <div className="stat-card card fade-in-up" style={{animationDelay: '0.1s'}}>
            <div className="stat-icon">🏃</div>
            <div className="stat-value">{stats.totalSessions}</div>
            <div className="stat-label">Total Sesi Lari</div>
          </div>

          <div className="stat-card card fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="stat-icon">🏆</div>
            <div className="stat-value">{stats.personalBest.halfMarathon}</div>
            <div className="stat-label">Half Marathon PB</div>
            <div className="stat-sublabel">{stats.personalBest.race}</div>
          </div>

          <div className="stat-card card fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="stat-icon">💨</div>
            <div className="stat-value">{stats.bestPace}</div>
            <div className="stat-label">Best Pace (min/km)</div>
            <div className="stat-sublabel">VO₂ Max: {stats.vo2Max}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreStats;
