
import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onFinished: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const statusMessages = [
    "INITIALIZING_CORE_SYSTEMS...",
    "SYNCING_GLOBAL_LOGISTICS_DATA...",
    "CONNECTING_TO_CHANGZHOU_HUB...",
    "VERIFYING_ASSET_INVENTORY...",
    "ESTABLISHING_TRADING_BRIDGE...",
    "MIP_TRADING_INTERFACE_READY"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onFinished, 800);
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 1;
      });
    }, 150);

    const statusInterval = setInterval(() => {
      setStatusIndex((prev) => (prev < statusMessages.length - 1 ? prev + 1 : prev));
    }, 400);

    return () => {
      clearInterval(interval);
      clearInterval(statusInterval);
    };
  }, [onFinished]);

  return (
    <div className={`fixed inset-0 z-[200] bg-[#050505] flex flex-col items-center justify-center transition-all duration-1000 ease-in-out ${isExiting ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100'}`}>
      {/* Background Technical Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="relative flex flex-col items-center">
        {/* Animated Ring */}
        <div className="relative w-32 h-32 md:w-48 md:h-48 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="48%"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
              fill="none"
            />
            <circle
              cx="50%"
              cy="50%"
              r="48%"
              stroke="#079c3c"
              strokeWidth="2"
              fill="none"
              strokeDasharray="300"
              strokeDashoffset={300 - (progress * 3)}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          
          <div className="text-center">
            <span className="block font-impact text-4xl md:text-6xl text-white tracking-tighter italic">MIP</span>
            <span className="block font-mono text-[10px] text-[#079c3c] mt-1 font-bold">{progress}%</span>
          </div>
        </div>

        {/* Technical Logs */}
        <div className="mt-16 text-center space-y-2">
          <div className="flex items-center justify-center space-x-3">
             <span className="w-1.5 h-1.5 bg-[#079c3c] rounded-full animate-pulse shadow-[0_0_8px_#079c3c]"></span>
             <p className="font-mono text-[9px] md:text-[11px] uppercase tracking-[0.4em] text-gray-500 min-w-[300px]">
               {statusMessages[statusIndex]}
             </p>
          </div>
          <div className="w-48 h-[1px] bg-white/5 mx-auto overflow-hidden relative">
            <div 
              className="absolute inset-0 bg-[#079c3c] transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* HUD Data Decors */}
        <div className="absolute -top-20 -left-20 opacity-10 hidden md:block">
          <div className="font-mono text-[8px] space-y-1 text-white uppercase">
            <div>sys_integrity: 100%</div>
            <div>log_route: chn_to_latam</div>
            <div>encryption: aes_256</div>
          </div>
        </div>
        <div className="absolute -bottom-20 -right-20 opacity-10 hidden md:block">
          <div className="font-mono text-[8px] space-y-1 text-white uppercase text-right">
            <div>ver: 2.0.25_enterprise</div>
            <div>node_status: optimal</div>
            <div>auth: active</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
