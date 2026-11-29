import React, { useEffect, useState } from 'react';
import PuzzleCanvas from './components/PuzzleCanvas';
import Navbar from './components/Navbar';
import FloatingDock from './components/FloatingDock';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [showBottomDock, setShowBottomDock] = useState(false);
  const headerRef = React.useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowBottomDock(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(headerEl);
    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-screen">
      <PuzzleCanvas theme={theme} />

      <div className="relative z-10">
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          headerRef={headerRef}
        />

        <main>
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <Contact theme={theme} />
        </main>
      </div>

      <FloatingDock visible={showBottomDock} />
    </div>
  );
}
