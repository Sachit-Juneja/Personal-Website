
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Research from './components/Research';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      <Navbar />
      
      <main className="max-w-screen-xl mx-auto px-6 md:px-12 py-32 space-y-24 md:space-y-32">
        <Hero />
        <Projects />
        <Research />
        <About />
        <Contact />
      </main>
    </div>
  );
};

export default App;
