
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const GeminiExpert: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'Bienvenido a MIP Internacional Trading SAS. Soy su asesor de trading experto. ¿Cómo puedo asistirle hoy con sus necesidades de logística global e infraestructura?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: "Eres el experto senior en logística y comercio internacional de MIP Internacional Trading SAS. Tu tono es profesional, lujoso, eficiente y altamente servicial. Ayudas a los clientes con dudas sobre Incoterms, rutas de envío, regulaciones aduaneras, suministro de maquinaria pesada y estrategias de trading global entre China y Latinoamérica. Mantén las respuestas concisas, elegantes y siempre alineadas con los valores de excelencia de MIP Internacional Trading SAS.",
          temperature: 0.7,
        },
      });

      const aiResponse = response.text || "Lo siento, tuve un problema procesando su solicitud. Por favor contacte a uno de nuestros asesores humanos de MIP Internacional Trading SAS.";
      setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'ai', text: "Nuestros sistemas están experimentando una alta demanda. Por favor intente más tarde o contáctenos directamente." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {isOpen ? (
        <div className="glass-effect w-[320px] sm:w-[350px] md:w-[400px] h-[450px] md:h-[500px] flex flex-col shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 border border-[#079c3c]/20">
          <div className="p-4 border-b border-[#079c3c]/30 flex justify-between items-center bg-[#1a1a1a]">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-[#079c3c] animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#079c3c]">Asesor MIP AI Expert</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto space-y-4 text-xs md:text-sm scrollbar-thin scrollbar-thumb-[#079c3c]/20">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-sm ${msg.role === 'user' ? 'bg-[#079c3c] text-[#0a0a0a] font-bold shadow-lg shadow-[#079c3c]/10' : 'bg-[#1a1a1a] border border-white/5 text-gray-300'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#1a1a1a] border border-white/5 p-3 text-[9px] md:text-[10px] text-[#079c3c] animate-pulse uppercase tracking-widest font-bold">Analizando mercado...</div>
              </div>
            )}
          </div>

          <div className="p-4 bg-[#0a0a0a] border-t border-white/5">
            <div className="flex space-x-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Logística, maquinaria..." 
                className="flex-grow bg-[#1a1a1a] border border-white/10 px-4 py-3 text-[10px] md:text-xs focus:border-[#079c3c] outline-none text-white transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isTyping}
                className="bg-[#079c3c] text-[#0a0a0a] px-3 md:px-4 py-3 hover:bg-white transition-all duration-300 disabled:opacity-50"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5"></path></svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 md:w-16 md:h-16 bg-[#079c3c] text-[#0a0a0a] flex items-center justify-center shadow-xl hover:scale-110 hover:bg-white transition-all duration-500 group relative rounded-full"
        >
          <svg className="w-7 h-7 md:w-8 md:h-8 group-hover:scale-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
          </svg>
          <div className="absolute top-0 right-0 w-3.5 h-3.5 md:w-4 md:h-4 bg-white rounded-full flex items-center justify-center border-2 border-[#0a0a0a]">
            <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-[#079c3c] rounded-full animate-ping"></div>
          </div>
        </button>
      )}
    </div>
  );
};

export default GeminiExpert;
