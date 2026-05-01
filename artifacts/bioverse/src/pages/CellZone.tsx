import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

export default function CellZone() {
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
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer text-primary hover:text-primary-foreground hover:bg-primary p-2 rounded-full transition-colors">
            <ArrowLeft />
          </motion.div>
        </Link>
        <div className="flex gap-2 text-sm tracking-wider font-mono">
          <span className="text-muted-foreground">UNIVERSE</span>
          <span className="text-accent">/</span>
          <span className="text-primary font-bold">THE CELL</span>
        </div>
      </div>

      <div className="relative z-10 h-screen flex flex-col items-center justify-center">
        <motion.div 
          className="w-96 h-96 rounded-full border-4 border-primary/30 flex items-center justify-center relative"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Nucleus */}
          <motion.div 
            className="w-32 h-32 rounded-full bg-accent/20 border-2 border-accent shadow-[0_0_30px_hsl(var(--accent)/0.5)] flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="text-xs text-accent font-bold tracking-widest">NUCLEUS</div>
          </motion.div>

          {/* Mitochondria */}
          <motion.div 
            className="absolute top-10 left-10 w-16 h-8 rounded-full bg-orange-500/20 border border-orange-500 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.5)] cursor-pointer"
            animate={{ rotate: 360, x: [0, 10, 0] }}
            transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, x: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
            whileHover={{ scale: 1.2 }}
          >
             <div className="text-[10px] text-orange-500 font-bold">ATP</div>
          </motion.div>
          
          <motion.div 
            className="absolute bottom-12 right-12 w-16 h-8 rounded-full bg-orange-500/20 border border-orange-500 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.5)] cursor-pointer"
            animate={{ rotate: -360, y: [0, -10, 0] }}
            transition={{ rotate: { duration: 15, repeat: Infinity, ease: "linear" }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
            whileHover={{ scale: 1.2 }}
          >
             <div className="text-[10px] text-orange-500 font-bold">ATP</div>
          </motion.div>

        </motion.div>
        
        <div className="absolute bottom-10 max-w-lg text-center p-6 bg-card/50 backdrop-blur-md rounded-xl border border-primary/20">
          <h2 className="text-2xl font-bold text-primary mb-2">Cellular Structure</h2>
          <p className="text-muted-foreground">The cell is the basic structural and functional unit of all forms of life. Every organelle works in harmony to sustain existence.</p>
        </div>
      </div>
    </motion.div>
  );
}
