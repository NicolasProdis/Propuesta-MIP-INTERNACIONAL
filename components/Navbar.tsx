
import React from 'react';
import { Section } from '../App';

interface NavbarProps {
  isScrolled: boolean;
  activeSection: Section;
  scrollTo: (id: Section) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, activeSection, scrollTo }) => {
  const menuItems: { id: Section; label: string }[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'empresa', label: 'Empresa' },
    { id: 'brochure', label: 'Portafolio' },
    { id: 'maquinaria', label: 'Catálogo' },
    { id: 'contacto', label: 'Contacto' },
  ];

  const lightSections: Section[] = ['empresa', 'brochure', 'trayectoria', 'equipo'];
  const isLight = lightSections.includes(activeSection);

  return (
    <nav className={`fixed w-full z-[120] transition-all duration-1000 ${
      isScrolled 
        ? `py-3 ${isLight ? 'bg-white/98 text-black border-black/5' : 'bg-[#050505]/98 text-white border-white/5'} backdrop-blur-3xl border-b shadow-2xl` 
        : 'py-10 bg-transparent text-white'
    }`}>
      {/* Subtle top gradient to separate from hero content */}
      {!isScrolled && (
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent pointer-events-none -z-10"></div>
      )}

      <div className="container mx-auto px-8 md:px-16 flex justify-between items-center max-w-[1600px]">
        {/* Brand Group */}
        <button onClick={() => scrollTo('inicio')} className="flex items-center space-x-4 group">
          <div className={`relative w-10 h-10 ${isScrolled && isLight ? 'bg-black' : 'bg-[#10b981]'} rounded-full flex items-center justify-center transition-all duration-700 shadow-lg overflow-hidden shrink-0`}>
            <span className={`${isScrolled && isLight ? 'text-white' : 'text-[#050505]'} font-impact text-lg tracking-tighter z-10`}>M</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
          </div>
          <div className="hidden sm:flex flex-col text-left leading-none">
            <span className={`text-[13px] font-impact tracking-[0.2em] uppercase transition-colors duration-700 ${isScrolled && isLight ? 'text-black' : 'text-white'}`}>MIP INTERNACIONAL</span>
            <span className="text-[8px] uppercase tracking-[0.6em] text-[#10b981] font-black mt-1 opacity-80">Trading S.A.S.</span>
          </div>
        </button>

        {/* Center Menu */}
        <div className="hidden lg:flex items-center space-x-10">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative text-[10px] uppercase tracking-[0.6em] font-black transition-all duration-500 ${
                activeSection === item.id 
                  ? 'text-[#10b981]' 
                  : (isScrolled && isLight ? 'text-gray-400 hover:text-black' : 'text-gray-500 hover:text-white')
              }`}
            >
              {item.label}
              <span className={`absolute -bottom-2 left-0 w-full h-[1px] bg-[#10b981] transition-transform duration-700 origin-left ${
                activeSection === item.id ? 'scale-x-100' : 'scale-x-0'
              }`}></span>
            </button>
          ))}
        </div>

        {/* Right Action */}
        <div className="flex items-center space-x-8">
          <button 
            onClick={() => scrollTo('contacto')}
            className={`hidden md:block px-8 py-2.5 border-[0.5px] font-black uppercase tracking-[0.6em] text-[9px] transition-all duration-700 rounded-sm ${
              isScrolled && isLight 
                ? 'border-black text-black hover:bg-black hover:text-white shadow-md' 
                : 'border-[#10b981] text-[#10b981] hover:bg-[#10b981] hover:text-black hover:shadow-[0_0_30px_#10b98133]'
            }`}
          >
            CONTACTAR
          </button>
          
          <button className={`lg:hidden transition-colors ${isScrolled && isLight ? 'text-black' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16" strokeWidth="2"></path></svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
