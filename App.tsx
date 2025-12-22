
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Machinery from './components/Machinery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GeminiExpert from './components/GeminiExpert';
import Projects from './components/Projects';
import Trajectory from './components/Trajectory';
import Team from './components/Team';
import Brochure from './components/Brochure';
import LoadingScreen from './components/LoadingScreen';
import SmartContact from './components/SmartContact';

export type Section = 'inicio' | 'empresa' | 'brochure' | 'proyectos' | 'servicios' | 'maquinaria' | 'trayectoria' | 'equipo' | 'contacto';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('inicio');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return;

    const observerOptions = {
      threshold: 0.05,
      rootMargin: '0px 0px -10% 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach((el) => revealObserver.observe(el));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections: Section[] = ['inicio', 'empresa', 'brochure', 'proyectos', 'servicios', 'maquinaria', 'trayectoria', 'equipo', 'contacto'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 250) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealObserver.disconnect();
    };
  }, [isLoading]);

  const scrollTo = (id: Section) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen selection:bg-[#079c3c] selection:text-black">
      {isLoading && <LoadingScreen onFinished={() => setIsLoading(false)} />}
      
      <div className={`transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar isScrolled={isScrolled} activeSection={activeSection} scrollTo={scrollTo} />
        
        <main className="relative flex flex-col">
          <section id="inicio" className="z-10"><Hero scrollTo={scrollTo} /></section>
          
          <section id="empresa" className="reveal-on-scroll py-16 md:py-20 bg-white"><About /></section>
          <section id="brochure" className="reveal-on-scroll py-16 md:py-20 bg-gray-50"><Brochure /></section>
          <section id="proyectos" className="reveal-on-scroll py-16 md:py-20 bg-[#0d0d0d]"><Projects /></section>
          <section id="servicios" className="reveal-on-scroll py-16 md:py-20 bg-[#111]"><Services /></section>
          <section id="maquinaria" className="reveal-on-scroll py-16 md:py-20 bg-[#050505]"><Machinery /></section>
          <section id="trayectoria" className="reveal-on-scroll py-16 md:py-20 bg-white"><Trajectory /></section>
          <section id="equipo" className="reveal-on-scroll py-16 md:py-20 bg-[#0a0a0a]"><Team /></section>
          <section id="contacto" className="reveal-on-scroll py-16 md:py-20 bg-[#050505]"><Contact /></section>
        </main>

        <Footer scrollTo={scrollTo} />
        <SmartContact />
        <GeminiExpert />
      </div>
    </div>
  );
};

export default App;
