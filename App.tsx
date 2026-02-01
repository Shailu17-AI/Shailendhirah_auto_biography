import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import PortfolioManager from './components/PortfolioManager';
import Contact from './components/Contact';
import FloatingContact from './components/FloatingContact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark selection:bg-brand-primary selection:text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <PortfolioManager />
      </main>
      <Contact />
      <FloatingContact />
    </div>
  );
};

export default App;