import React from 'react';
import HeroSection from './components/HeroSection';
import CoreStats from './components/CoreStats';
import RunningJourney from './components/RunningJourney';
import VisualSupport from './components/VisualSupport';
import Gallery from './components/Gallery';
import ContactSection from './components/ContactSection';
import { runnerData } from './data/runnerData';
import './App.css';

function App() {
  return (
    <div className="app">
      <HeroSection personal={runnerData.personal} />
      <CoreStats stats={runnerData.stats} />
      <RunningJourney journey={runnerData.journey} />
      <VisualSupport visualData={runnerData.visualData} contact={runnerData.contact} />
      <Gallery gallery={runnerData.gallery} />
      <ContactSection contact={runnerData.contact} />
    </div>
  );
}

export default App;
