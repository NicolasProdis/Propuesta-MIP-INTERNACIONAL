
import React, { useEffect, useRef, useState } from 'react';

const team = [
  { role: "Director General", name: "Kai Mo" },
  { role: "Directora Relaciones Institucionales", name: "Valentina Muñoz Pineda" },
  { role: "Director Administrativo", name: "Luis Gabriel Barajas Lamprea" },
  { role: "Director de Proyectos", name: "Julio Hernán Gomez Velez" },
  { role: "Director Financiero y Contable", name: "Carlos Yohanny Heredia Hernandez" }
];

const Team: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="equipo" ref={sectionRef} className="py-24 md:py-40 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Image: High-end Workshop */}
      <div className="absolute inset-0 opacity-[0.02]">
        <img 
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover grayscale"
          alt="Workshop Background"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="flex flex-col items-center text-center mb-24 reveal-on-scroll">
          <h2 className="text-[#079c3c] text-xs uppercase tracking-[0.8em] mb-6 font-black">Liderazgo Corporativo</h2>
          <h3 className="text-5xl md:text-8xl font-impact italic text-white leading-none uppercase tracking-tighter mb-8">Estructura <br /> <span className="text-white/10">Directiva.</span></h3>
          <div className="h-[2px] w-24 bg-[#079c3c] mb-12"></div>
          <p className="text-gray-400 font-light leading-relaxed max-w-2xl text-sm md:text-base italic uppercase tracking-widest">
            "Garantizamos la transparencia, eficiencia y cumplimiento normativo en cada una de nuestras operaciones globales."
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {team.map((member, idx) => (
            <div 
              key={idx} 
              className={`group border-l border-white/5 pl-8 transition-all duration-1000 hover:border-[#079c3c] ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#079c3c] mb-3 font-black group-hover:tracking-[0.5em] transition-all">{member.role}</h4>
              <p className="text-xl md:text-2xl font-impact text-white tracking-wider uppercase italic group-hover:text-[#079c3c] transition-colors">{member.name}</p>
              <div className="mt-6 w-12 h-[1px] bg-white/10 group-hover:w-full transition-all duration-1000"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
