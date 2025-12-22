
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="py-16 md:py-32 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#079c3c_0%,_transparent_70%)]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          
          <div>
            <h2 className="text-[#079c3c] text-[10px] uppercase tracking-[0.8em] font-black mb-8 md:mb-10">Conexión Estratégica</h2>
            <h3 className="text-4xl md:text-7xl lg:text-8xl font-impact italic mb-10 md:mb-12 leading-tight uppercase">Inicie su <br /> Despliegue.</h3>
            
            <div className="space-y-8 md:space-y-10">
              <div className="flex items-start space-x-6">
                <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 border border-[#079c3c]/30 flex items-center justify-center text-[#079c3c]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeWidth="1.5"></path></svg>
                </div>
                <div>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-600 block mb-1">HQ Bogotá</span>
                  <p className="text-base md:text-lg font-medium">Edificio Urysa, Cra. 20b #77-5</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 border border-[#079c3c]/30 flex items-center justify-center text-[#079c3c]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeWidth="1.5"></path></svg>
                </div>
                <div>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-600 block mb-1">Soporte Corporativo</span>
                  <p className="text-base md:text-lg font-medium">comunicaciones@mipgroup.com.co</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0a0a0a] p-8 md:p-12 border border-white/5 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-20 md:w-24 h-[1px] bg-[#079c3c]"></div>
            <form className="space-y-6 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="border-b border-white/10">
                  <input type="text" className="w-full bg-transparent px-0 py-3 md:py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#079c3c] transition-colors" placeholder="Nombre Completo" />
                </div>
                <div className="border-b border-white/10">
                  <input type="email" className="w-full bg-transparent px-0 py-3 md:py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#079c3c] transition-colors" placeholder="Correo Corporativo" />
                </div>
              </div>
              <div className="border-b border-white/10">
                <textarea rows={4} className="w-full bg-transparent px-0 py-3 md:py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#079c3c] transition-colors resize-none" placeholder="Detalles del Proyecto o Requerimiento de Maquinaria"></textarea>
              </div>
              <button type="submit" className="w-full py-4 md:py-5 bg-[#079c3c] text-[#0a0a0a] font-black uppercase tracking-[0.4em] hover:bg-white transition-all shadow-xl shadow-[#079c3c]/20">
                Enviar Solicitud
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
