import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Activity, Brain, Wind } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

type SystemType = 'circulatory' | 'nervous' | 'respiratory' | null;

export default function BodyZone() {
  const [activeSystem, setActiveSystem] = useState<SystemType>('circulatory');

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
      className="min-h-screen bg-background relative overflow-hidden text-foreground"
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleField />
      
      {/* Nav */}
      <div className="absolute top-0 left-0 p-6 z-50 flex items-center gap-4">
        <Link href="/">
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer text-[#ff0088] hover:text-white hover:bg-[#ff0088] p-2 rounded-full transition-colors">
            <ArrowLeft />
          </motion.div>
        </Link>
        <div className="flex gap-2 text-sm tracking-wider font-mono">
          <span className="text-muted-foreground">UNIVERSE</span>
          <span className="text-accent">/</span>
          <span className="text-[#ff0088] font-bold">HUMAN BODY</span>
        </div>
      </div>

      <div className="relative z-10 h-screen flex flex-col md:flex-row items-center justify-center p-8 gap-12">
        {/* Silhouette & Systems */}
        <div className="flex-1 flex justify-center items-center h-full relative">
          <motion.div 
            className="relative w-64 h-[500px]"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Body Outline */}
            <svg viewBox="0 0 100 300" className="w-full h-full opacity-20">
              <path d="M50 10 C55 10, 60 15, 60 25 C60 35, 55 40, 50 40 C45 40, 40 35, 40 25 C40 15, 45 10, 50 10 Z 
                       M40 45 L60 45 C75 45, 80 50, 85 80 L90 140 C90 145, 85 150, 80 140 L70 90 L70 150 C70 160, 65 170, 65 200 L65 280 C65 290, 55 290, 55 280 L55 170 L45 170 L45 280 C45 290, 35 290, 35 280 L35 200 C35 170, 30 160, 30 150 L30 90 L20 140 C15 150, 10 145, 10 140 L15 80 C20 50, 25 45, 40 45 Z" fill="hsl(var(--primary))"/>
            </svg>

            {/* Overlays */}
            <AnimatePresence>
              {activeSystem === 'circulatory' && (
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                >
                  <motion.div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_20px_#ef4444]" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
                  {/* Veins effect */}
                  <svg className="absolute inset-0 w-full h-full stroke-red-500/50 fill-none stroke-[0.5]" viewBox="0 0 100 300">
                    <path d="M50 45 L50 150 M50 60 L70 90 M50 60 L30 90 M50 150 L65 280 M50 150 L35 280" />
                  </svg>
                </motion.div>
              )}
              {activeSystem === 'nervous' && (
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                >
                  <motion.div className="absolute top-8 w-8 h-8 bg-blue-400 rounded-full shadow-[0_0_20px_#60a5fa] blur-[2px]" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.5, repeat: Infinity }} />
                   {/* Nerves effect */}
                  <svg className="absolute inset-0 w-full h-full stroke-blue-400/60 fill-none stroke-[0.5]" viewBox="0 0 100 300">
                    <path d="M50 25 L50 280 M50 70 L85 140 M50 70 L15 140 M50 200 L65 280 M50 200 L35 280" strokeDasharray="2 2" />
                  </svg>
                </motion.div>
              )}
              {activeSystem === 'respiratory' && (
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                >
                  <motion.div className="absolute top-16 flex gap-2" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
                    <div className="w-6 h-10 bg-cyan-300/40 rounded-full blur-[2px]" />
                    <div className="w-6 h-10 bg-cyan-300/40 rounded-full blur-[2px]" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex-1 max-w-sm flex flex-col gap-4">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff0088] to-accent mb-6">
            Physiology
          </h2>
          
          <button 
            className={`p-6 rounded-xl border text-left transition-all group flex items-center gap-4 ${activeSystem === 'circulatory' ? 'bg-red-500/20 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'bg-card/50 border-border hover:bg-card'}`}
            onClick={() => setActiveSystem('circulatory')}
          >
            <div className={`p-3 rounded-full ${activeSystem === 'circulatory' ? 'bg-red-500/20 text-red-500' : 'bg-muted text-muted-foreground'}`}>
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`font-bold ${activeSystem === 'circulatory' ? 'text-red-500' : 'text-foreground'}`}>Circulatory System</h3>
              <p className="text-sm text-muted-foreground mt-1">Transports oxygen, nutrients, and hormones.</p>
            </div>
          </button>

          <button 
            className={`p-6 rounded-xl border text-left transition-all group flex items-center gap-4 ${activeSystem === 'nervous' ? 'bg-blue-500/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'bg-card/50 border-border hover:bg-card'}`}
            onClick={() => setActiveSystem('nervous')}
          >
            <div className={`p-3 rounded-full ${activeSystem === 'nervous' ? 'bg-blue-500/20 text-blue-500' : 'bg-muted text-muted-foreground'}`}>
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`font-bold ${activeSystem === 'nervous' ? 'text-blue-500' : 'text-foreground'}`}>Nervous System</h3>
              <p className="text-sm text-muted-foreground mt-1">Coordinates actions by transmitting signals.</p>
            </div>
          </button>

          <button 
            className={`p-6 rounded-xl border text-left transition-all group flex items-center gap-4 ${activeSystem === 'respiratory' ? 'bg-cyan-500/20 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]' : 'bg-card/50 border-border hover:bg-card'}`}
            onClick={() => setActiveSystem('respiratory')}
          >
            <div className={`p-3 rounded-full ${activeSystem === 'respiratory' ? 'bg-cyan-500/20 text-cyan-500' : 'bg-muted text-muted-foreground'}`}>
              <Wind className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`font-bold ${activeSystem === 'respiratory' ? 'text-cyan-500' : 'text-foreground'}`}>Respiratory System</h3>
              <p className="text-sm text-muted-foreground mt-1">Facilitates gas exchange with the environment.</p>
            </div>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
