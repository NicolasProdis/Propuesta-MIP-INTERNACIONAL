
import React from 'react';
import { Section } from '../App';

interface FooterProps {
  scrollTo: (id: Section) => void;
}

const Footer: React.FC<FooterProps> = ({ scrollTo }) => {
  const logoUrl = "https://lh3.googleusercontent.com/d/1Dn5wtv1-YSndkksI5vxyPvFk4TL40koT";

  return (
    <footer className="bg-[#050505] pt-16 md:pt-24 pb-8 md:pb-12 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-16 md:mb-24">
          
          <div className="md:col-span-5">
            <div className="flex items-center space-x-4 md:space-x-5 mb-8">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-full p-2 flex items-center justify-center shadow-inner overflow-hidden shrink-0">
                <img 
                  src={logoUrl} 
                  alt="MIP Internacional Trading SAS Logo" 
                  className="w-full h-full object-contain" 
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://i.ibb.co/3mbm84W/mip-logo.png";
                  }}
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl md:text-2xl font-bold tracking-[0.2em] text-white">MIP</span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.45em] text-[#079c3c] font-black">Internacional</span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.45em] text-gray-500 font-bold">Trading SAS</span>
              </div>
            </div>
            <p className="text-gray-500 text-xs md:text-sm max-w-sm leading-relaxed font-light">
              Elevamos los estándares operativos de <span className="text-white font-medium">MIP Internacional Trading SAS</span> a través de la excelencia técnica y el compromiso con el desarrollo de infraestructura global.
            </p>
            <div className="flex space-x-6 mt-10">
              {['LinkedIn', 'Instagram', 'WhatsApp'].map((social) => (
                <a key={social} href="#" className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-gray-600 hover:text-[#079c3c] transition-colors font-bold">{social}</a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="text-[10px] md:text-[11px] uppercase tracking-[0.5em] text-white mb-6 md:mb-8 font-black">Explorar</h4>
            <ul className="space-y-3 md:space-y-4 text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-gray-500 font-bold">
              <li><button onClick={() => scrollTo('inicio')} className="hover:text-[#079c3c] transition-colors outline-none">Inicio</button></li>
              <li><button onClick={() => scrollTo('empresa')} className="hover:text-[#079c3c] transition-colors outline-none">Nuestra Empresa</button></li>
              <li><button onClick={() => scrollTo('proyectos')} className="hover:text-[#079c3c] transition-colors outline-none">Proyectos</button></li>
              <li><button onClick={() => scrollTo('maquinaria')} className="hover:text-[#079c3c] transition-colors outline-none">Maquinaria</button></li>
              <li><button onClick={() => scrollTo('trayectoria')} className="hover:text-[#079c3c] transition-colors outline-none">Trayectoria</button></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[10px] md:text-[11px] uppercase tracking-[0.5em] text-white mb-6 md:mb-8 font-black">Contacto Corporativo</h4>
            <ul className="space-y-4 md:space-y-6 text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-gray-500 font-medium">
              <li className="flex flex-col space-y-1 md:space-y-2">
                <span className="text-[#079c3c] font-black">Bogotá, Colombia</span>
                <span className="italic">Edificio Urysa, Cra. 20b #77-5</span>
              </li>
              <li className="flex flex-col space-y-1 md:space-y-2">
                <span className="text-[#079c3c] font-black">Changzhou, China</span>
                <span className="italic">Xinbei District, Central Industrial Area</span>
              </li>
              <li className="pt-2 md:pt-4">
                <button 
                  onClick={() => scrollTo('contacto')}
                  className="w-full px-6 md:px-8 py-3 md:py-4 border border-[#079c3c]/30 text-[#079c3c] hover:bg-[#079c3c] hover:text-[#0a0a0a] transition-all duration-500 font-black uppercase text-[9px] md:text-[10px] tracking-[0.3em]"
                >
                  Consultar Disponibilidad
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10 pt-8 md:pt-12 border-t border-white/5">
          <p className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-gray-700 font-black text-center md:text-left">
            © {new Date().getFullYear()} MIP INTERNACIONAL TRADING S.A.S. | RIT #123-456-789
          </p>
          <div className="flex space-x-8 md:space-x-12 text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-gray-600 font-bold">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Sostenibilidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
