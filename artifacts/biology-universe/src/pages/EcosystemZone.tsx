import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Sun, Moon, Leaf, Droplets, CloudRain } from 'lucide-react';

export default function EcosystemZone() {
  const [isDay, setIsDay] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        window.history.back();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.div 
      className="min-h-screen relative overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: isDay ? '#1a365d' : '#020617' }}
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.8 }}
    >
      {/* Dynamic Lighting Background */}
      <motion.div 
        className="absolute inset-0 opacity-50 mix-blend-screen pointer-events-none"
        animate={{ background: isDay ? 'radial-gradient(circle at 50% 20%, #fbbf24 0%, transparent 60%)' : 'radial-gradient(circle at 50% 20%, #818cf8 0%, transparent 60%)' }}
        transition={{ duration: 1 }}
      />

      {/* Nav */}
      <div className="absolute top-0 left-0 p-6 z-50 flex items-center gap-4">
        <Link href="/">
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer text-[#ffd400] hover:text-black hover:bg-[#ffd400] p-2 rounded-full transition-colors">
            <ArrowLeft />
          </motion.div>
        </Link>
        <div className="flex gap-2 text-sm tracking-wider font-mono">
          <span className="text-slate-400">UNIVERSE</span>
          <span className="text-slate-500">/</span>
          <span className="text-[#ffd400] font-bold">ECOSYSTEMS</span>
        </div>
      </div>

      {/* Cycle Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <button 
          onClick={() => setIsDay(!isDay)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur border border-white/10 text-white hover:bg-black/60 transition-colors"
        >
          {isDay ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
          <span className="text-sm font-mono">{isDay ? 'DAY CYCLE' : 'NIGHT CYCLE'}</span>
        </button>
      </div>

      <div className="absolute inset-0 flex flex-col justify-end">
        {/* Atmosphere */}
        <div className="h-2/5 relative">
          <motion.div 
            className="absolute top-10 left-20 opacity-30"
            animate={{ x: [0, 100, 0] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <CloudRain className="w-24 h-24 text-slate-300" />
          </motion.div>
          <motion.div 
            className="absolute top-20 right-40 opacity-20"
            animate={{ x: [0, -80, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <CloudRain className="w-32 h-32 text-slate-400" />
          </motion.div>
        </div>

        {/* Land/Forest */}
        <div className="h-1/5 bg-gradient-to-t from-emerald-900 to-emerald-800/20 relative z-10 border-t border-emerald-500/30">
          <div className="absolute -top-12 left-1/4">
            <motion.div animate={{ rotate: [0, 2, -2, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
              <Leaf className="w-24 h-24 text-emerald-500/80 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
            </motion.div>
          </div>
          <div className="absolute -top-16 right-1/3">
            <motion.div animate={{ rotate: [0, -3, 3, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}>
              <Leaf className="w-32 h-32 text-emerald-600/80 drop-shadow-[0_0_15px_rgba(5,150,105,0.5)]" />
            </motion.div>
          </div>
        </div>

        {/* Ocean/Water */}
        <div className="h-2/5 bg-gradient-to-b from-cyan-900/80 to-blue-950 relative z-20 border-t border-cyan-400/30 backdrop-blur-md">
          {/* Ripples */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-full opacity-30"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(34,211,238,0.1) 10px, rgba(34,211,238,0.1) 11px)' }}
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          
          <motion.div 
            className="absolute top-1/4 left-1/4"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Droplets className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          </motion.div>
        </div>
      </div>

      {/* Info Overlay */}
      <div className="absolute bottom-12 right-12 z-50 max-w-sm bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-white">
        <h3 className="text-2xl font-bold mb-2 text-[#ffd400]">Biosphere</h3>
        <p className="text-white/70 text-sm leading-relaxed">
          An ecosystem is a geographic area where plants, animals, and other organisms, as well as weather and landscape, work together to form a bubble of life.
        </p>
      </div>

    </motion.div>
  );
}
