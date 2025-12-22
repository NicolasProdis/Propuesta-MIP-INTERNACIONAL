
import React, { useState } from 'react';

const SmartContact: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-8 left-8 z-[70] flex flex-col items-start space-y-4">
      {isExpanded && (
        <div className="flex flex-col space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <a 
            href="https://wa.me/yournumber" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-4 bg-[#079c3c] text-white px-6 py-4 rounded-full shadow-2xl hover:scale-105 transition-all group"
          >
            <span className="text-[10px] font-black uppercase tracking-widest">WhatsApp Directo</span>
            <div className="bg-white/20 p-2 rounded-full">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.554.922 3.402 1.409 5.284 1.41h.005c5.728 0 10.389-4.661 10.391-10.39 0-2.778-1.082-5.39-3.048-7.358-1.965-1.967-4.575-3.05-7.354-3.051-5.729 0-10.39 4.662-10.393 10.391 0 2.001.571 3.948 1.654 5.617l-1.091 3.982 4.072-1.069z"/></svg>
            </div>
          </a>
          <button 
            onClick={() => {
              const el = document.getElementById('contacto');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center space-x-4 bg-white text-black px-6 py-4 rounded-full shadow-2xl hover:scale-105 transition-all group border border-black/5"
          >
            <span className="text-[10px] font-black uppercase tracking-widest">Formulario VIP</span>
            <div className="bg-black/10 p-2 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeWidth="2"></path></svg>
            </div>
          </button>
        </div>
      )}
      
      <button 
        onMouseEnter={() => setIsExpanded(true)}
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${isExpanded ? 'bg-black text-[#079c3c] rotate-180' : 'bg-[#079c3c] text-[#0a0a0a] hover:scale-110'}`}
      >
        {isExpanded ? (
          <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2.5"></path></svg>
        ) : (
          <div className="flex flex-col items-center">
            <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" strokeWidth="1.5"></path></svg>
          </div>
        )}
      </button>
    </div>
  );
};

export default SmartContact;
