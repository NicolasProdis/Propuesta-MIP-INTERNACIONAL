
import React, { useState } from 'react';
import { Section } from '../App';

interface NavbarProps {
  isScrolled: boolean;
  activeSection: Section;
  scrollTo: (id: Section) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, activeSection, scrollTo }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const menuItems: { id: Section; label: string }[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'empresa', label: 'Empresa' },
    { id: 'brochure', label: 'Portafolio' },
    { id: 'maquinaria', label: 'Catálogo' },
    { id: 'contacto', label: 'Contacto' },
  ];

  const lightSections: Section[] = ['empresa', 'brochure', 'trayectoria', 'equipo'];
  const isLight = lightSections.includes(activeSection);

  const handleNavClick = (id: Section) => {
    scrollTo(id);
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed w-full z-[120] transition-all duration-700 ${
        isScrolled 
          ? `py-3 ${isLight ? 'bg-white/98 text-black border-black/5' : 'bg-[#050505]/98 text-white border-white/5'} backdrop-blur-3xl border-b shadow-2xl` 
          : 'py-6 md:py-8 bg-transparent text-white'
      }`}>
        {!isScrolled && (
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/90 to-transparent pointer-events-none -z-10"></div>
        )}

        <div className="container mx-auto px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-3 items-center max-w-7xl">
          
          {/* Column 1: Logo Area - justify-self-start */}
          <div className="flex justify-start">
            <button 
              onClick={() => scrollTo('inicio')} 
              className="flex items-center space-x-3 group transition-transform hover:opacity-80 shrink-0"
            >
              <div className={`relative w-10 h-10 md:w-11 md:h-11 ${isScrolled && isLight ? 'bg-black' : 'bg-[#079c3c] shadow-[0_0_20px_rgba(7,156,60,0.4)]'} rounded-full flex items-center justify-center transition-all duration-700 shrink-0`}>
                <span className={`${isScrolled && isLight ? 'text-white' : 'text-black'} font-impact text-xl md:text-2xl tracking-tighter`}>M</span>
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className={`text-[11px] md:text-[13px] font-impact tracking-[0.2em] md:tracking-[0.3em] uppercase transition-colors duration-700 ${isScrolled && isLight ? 'text-black' : 'text-white'}`}>MIP INTERNACIONAL</span>
                <span className="text-[7px] md:text-[8px] uppercase tracking-[0.4em] md:tracking-[0.5em] text-[#079c3c] font-black mt-1">Trading S.A.S.</span>
              </div>
            </button>
          </div>

          {/* Column 2: Desktop Menu - justify-self-center (Zero Overlap Guaranteed) */}
          <div className="hidden lg:flex items-center justify-center space-x-6 xl:space-x-10">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative text-[9px] xl:text-[10px] uppercase tracking-[0.4em] xl:tracking-[0.5em] font-black transition-all duration-500 py-2 whitespace-nowrap ${
                  activeSection === item.id 
                    ? 'text-[#079c3c]' 
                    : (isScrolled && isLight ? 'text-gray-400 hover:text-black' : 'text-gray-500 hover:text-white')
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-[#079c3c] transition-all duration-700 origin-left ${
                  activeSection === item.id ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                }`}></span>
              </button>
            ))}
          </div>

          {/* Column 3: Action Section - justify-self-end */}
          <div className="flex items-center justify-end">
            <button 
              onClick={() => scrollTo('contacto')}
              className={`hidden sm:block px-6 md:px-8 py-2.5 md:py-3 border font-black uppercase tracking-[0.35em] text-[9px] md:text-[10px] transition-all duration-700 rounded-sm whitespace-nowrap ${
                isScrolled && isLight 
                  ? 'border-black text-black hover:bg-black hover:text-white' 
                  : 'border-[#079c3c] text-[#079c3c] hover:bg-[#079c3c] hover:text-black'
              }`}
            >
              Contactar
            </button>
            
            <button 
              onClick={() => setIsMenuOpen(true)}
              className={`lg:hidden p-2 ml-4 ${isScrolled && isLight ? 'text-black' : 'text-white'}`}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M4 8h16M4 16h16" strokeWidth="2" strokeLinecap="round"></path>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[150] bg-[#050505] transition-all duration-700 ease-in-out ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-[#079c3c] p-2">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round"></path>
          </svg>
        </button>
        <div className="flex flex-col items-center justify-center h-full space-y-10">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-4xl font-impact italic uppercase tracking-widest text-white hover:text-[#079c3c] transition-all"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
