
import React, { useEffect, useRef, useState } from 'react';

const team = [
  { role: "Director General", name: "Kai Mo" },
  { role: "Directora de Compras e Importaciones", name: "Maryuri Zursibel Marin Mateus" },
  { role: "Directora Relaciones Institucionales", name: "Valentina Muñoz Pineda" },
  { role: "Director Financiero y Contable", name: "Carlos Yohanny Heredia Hernandez" },
  { role: "Director de Proyectos", name: "Julio Hernán Gomez Velez" },
  { role: "Director Administrativo", name: "Luis Gabriel Barajas Lamprea" }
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
    <section id="equipo" ref={sectionRef} className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Image: High-end Workshop */}
      <div className="absolute inset-0 opacity-[0.03]">
        <img 
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover grayscale"
          alt="Workshop Background"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3">
            <h2 className="text-[#10b981] text-sm uppercase tracking-[0.5em] mb-4">Liderazgo</h2>
            <h3 className="text-5xl font-luxury italic mb-8">Organigrama Corporativo</h3>
            <p className="text-gray-500 font-light leading-relaxed">
              Un equipo directivo altamente calificado que garantiza la transparencia, eficiencia y cumplimiento normativo en cada una de nuestras operaciones globales de maquinaria amarilla.
            </p>
            <div className="mt-12 flex items-center space-x-4">
              <div className="w-12 h-[1px] bg-[#10b981]"></div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#10b981] font-bold">MIP Executive</span>
            </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {team.map((member, idx) => (
              <div 
                key={idx} 
                className={`group border-l border-white/10 pl-8 transition-all duration-1000 hover:border-[#10b981] ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#10b981] mb-2 font-bold group-hover:tracking-[0.4em] transition-all">{member.role}</h4>
                <p className="text-xl font-medium text-white group-hover:text-white transition-colors">{member.name}</p>
                <div className="mt-4 w-0 h-[1px] bg-[#10b981]/30 group-hover:w-full transition-all duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
