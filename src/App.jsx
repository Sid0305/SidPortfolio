import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ArchitectureSection from './components/ArchitectureSection';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import DeveloperTerminal from './components/DeveloperTerminal';

function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <div className="portfolio-app">
      <Navbar 
        onOpenResume={() => setResumeOpen(true)} 
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main>
        <Hero 
          onOpenResume={() => setResumeOpen(true)} 
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <About onOpenResume={() => setResumeOpen(true)} />
        <ArchitectureSection />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Modals */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <DeveloperTerminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}

export default App;
