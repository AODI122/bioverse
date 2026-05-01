import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Clock } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

const ERAS = [
  { id: 'precambrian', name: 'Precambrian', years: '4.6B - 541M ya', desc: 'Formation of Earth, first single-celled life, oxygenation of the atmosphere.', color: '#aa00ff' },
  { id: 'paleozoic', name: 'Paleozoic', years: '541M - 252M ya', desc: 'Cambrian explosion, early fish, land plants, and amphibians.', color: '#00d4ff' },
  { id: 'mesozoic', name: 'Mesozoic', years: '252M - 66M ya', desc: 'Age of reptiles, first dinosaurs, mammals, and birds.', color: '#00ff88' },
  { id: 'cenozoic', name: 'Cenozoic', years: '66M ya - Present', desc: 'Age of mammals, early humans, modern flora and fauna.', color: '#ff0088' },
];

export default function EvolutionZone() {
  const [activeEra, setActiveEra] = useState(ERAS[0]);
  const constraintsRef = useRef(null);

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
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer text-[#aa00ff] hover:text-white hover:bg-[#aa00ff] p-2 rounded-full transition-colors">
            <ArrowLeft />
          </motion.div>
        </Link>
        <div className="flex gap-2 text-sm tracking-wider font-mono">
          <span className="text-muted-foreground">UNIVERSE</span>
          <span className="text-accent">/</span>
          <span className="text-[#aa00ff] font-bold">EVOLUTION</span>
        </div>
      </div>

      <div className="relative z-10 h-screen flex flex-col items-center justify-center p-8">
        
        <div className="text-center mb-16 max-w-2xl">
          <motion.div
             key={activeEra.id}
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
          >
            <h2 className="text-5xl font-bold mb-4" style={{ color: activeEra.color, textShadow: `0 0 20px ${activeEra.color}80` }}>
              {activeEra.name}
            </h2>
            <div className="flex items-center justify-center gap-2 text-muted-foreground font-mono mb-6">
              <Clock className="w-4 h-4" />
              {activeEra.years}
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {activeEra.desc}
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="w-full max-w-5xl relative" ref={constraintsRef}>
          {/* Background Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-primary via-accent to-secondary"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Nodes */}
          <div className="relative flex justify-between">
            {ERAS.map((era) => {
              const isActive = activeEra.id === era.id;
              return (
                <button
                  key={era.id}
                  onClick={() => setActiveEra(era)}
                  className="relative group outline-none"
                >
                  <motion.div 
                    className="w-6 h-6 rounded-full border-4 border-background relative z-10 transition-colors"
                    style={{ 
                      backgroundColor: isActive ? era.color : 'hsl(var(--muted))',
                      boxShadow: isActive ? `0 0 20px ${era.color}` : 'none'
                    }}
                    animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <div className={`absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-sm transition-colors ${isActive ? 'text-foreground font-bold' : 'text-muted-foreground group-hover:text-foreground'}`}>
                    {era.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
