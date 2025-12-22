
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
      <nav className={`fixed w-full z-[120] transition-all duration-1000 ${
        isScrolled 
          ? `py-4 ${isLight ? 'bg-white/98 text-black border-black/5' : 'bg-[#050505]/98 text-white border-white/5'} backdrop-blur-3xl border-b shadow-2xl` 
          : 'py-6 md:py-12 bg-transparent text-white'
      }`}>
        {!isScrolled && (
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none -z-10"></div>
        )}

        <div className="container mx-auto px-6 md:px-20 flex justify-between items-center max-w-[1800px]">
          <button onClick={() => scrollTo('inicio')} className="flex items-center space-x-3 md:space-x-5 group">
            <div className={`relative w-9 h-9 md:w-11 md:h-11 ${isScrolled && isLight ? 'bg-black' : 'bg-[#079c3c]'} rounded-full flex items-center justify-center transition-all duration-700 shadow-xl overflow-hidden shrink-0`}>
              <span className={`${isScrolled && isLight ? 'text-white' : 'text-[#050505]'} font-impact text-lg md:text-xl tracking-tighter z-10`}>M</span>
            </div>
            <div className="flex flex-col text-left leading-none">
              <span className={`text-[11px] md:text-[14px] font-impact tracking-[0.25em] uppercase transition-colors duration-700 ${isScrolled && isLight ? 'text-black' : 'text-white'}`}>MIP INTERNACIONAL</span>
              <span className="text-[7px] md:text-[9px] uppercase tracking-[0.5em] text-[#079c3c] font-black mt-1 opacity-90">Trading S.A.S.</span>
            </div>
          </button>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-10 xl:space-x-14">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative text-[11px] uppercase tracking-[0.7em] font-black transition-all duration-500 py-2 ${
                  activeSection === item.id 
                    ? 'text-[#079c3c]' 
                    : (isScrolled && isLight ? 'text-gray-400 hover:text-black' : 'text-gray-500 hover:text-white')
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#079c3c] transition-all duration-700 origin-center ${
                  activeSection === item.id ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                }`}></span>
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4 md:space-x-10">
            <button 
              onClick={() => scrollTo('contacto')}
              className={`hidden sm:block px-6 md:px-10 py-2.5 md:py-3 border-[0.5px] font-black uppercase tracking-[0.4em] text-[9px] md:text-[10px] transition-all duration-700 rounded-sm ${
                isScrolled && isLight 
                  ? 'border-black text-black hover:bg-black hover:text-white' 
                  : 'border-[#079c3c] text-[#079c3c] hover:bg-[#079c3c] hover:text-black'
              }`}
            >
              CONTACTAR
            </button>
            
            <button 
              onClick={() => setIsMenuOpen(true)}
              className={`lg:hidden p-2 transition-colors ${isScrolled && isLight ? 'text-black' : 'text-white'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M4 8h16M4 16h16" strokeWidth="2" strokeLinecap="round"></path>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[150] bg-black transition-all duration-700 ease-in-out ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
        <div className="absolute top-8 right-8">
          <button onClick={() => setIsMenuOpen(false)} className="text-[#079c3c] p-2">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" strokeWidth="1.5" strokeLinecap="round"></path>
            </svg>
          </button>
        </div>
        
        <div className="flex flex-col items-center justify-center h-full space-y-12">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-4xl font-impact italic uppercase tracking-widest transition-colors ${
                activeSection === item.id ? 'text-[#079c3c]' : 'text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-12">
            <button 
              onClick={() => handleNavClick('contacto')}
              className="bg-[#079c3c] text-black px-12 py-5 font-black uppercase tracking-widest text-xs"
            >
              Iniciar Proyecto
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
