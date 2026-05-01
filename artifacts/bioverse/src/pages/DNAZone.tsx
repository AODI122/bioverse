import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Dna, Database, Microscope } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

const BASE_PAIRS = [
  { type: 'A-T', color1: '#00d4ff', color2: '#ff0088', code: 'Adenine - Thymine' },
  { type: 'G-C', color1: '#00ff88', color2: '#ffd400', code: 'Guanine - Cytosine' },
  { type: 'T-A', color1: '#ff0088', color2: '#00d4ff', code: 'Thymine - Adenine' },
  { type: 'C-G', color1: '#ffd400', color2: '#00ff88', code: 'Cytosine - Guanine' },
  { type: 'A-T', color1: '#00d4ff', color2: '#ff0088', code: 'Adenine - Thymine' },
  { type: 'G-C', color1: '#00ff88', color2: '#ffd400', code: 'Guanine - Cytosine' },
  { type: 'T-A', color1: '#ff0088', color2: '#00d4ff', code: 'Thymine - Adenine' },
  { type: 'C-G', color1: '#ffd400', color2: '#00ff88', code: 'Cytosine - Guanine' },
];

export default function DNAZone() {
  const [selectedPair, setSelectedPair] = useState<typeof BASE_PAIRS[0] | null>(null);
  const [mutationMode, setMutationMode] = useState(false);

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
          <span className="text-primary font-bold">DNA & GENETICS</span>
        </div>
      </div>

      <div className="relative z-10 h-screen flex flex-col md:flex-row items-center justify-center p-8 gap-12">
        {/* DNA Helix */}
        <div className="flex-1 flex justify-center items-center h-full perspective-[1000px]">
          <motion.div 
            className="flex flex-col gap-6"
            animate={{ rotateY: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {BASE_PAIRS.map((pair, index) => (
              <motion.div 
                key={index}
                className="relative w-48 h-2 flex items-center justify-between cursor-pointer group"
                style={{ 
                  transform: `rotateY(${index * 45}deg) translateZ(50px)`,
                  transformStyle: 'preserve-3d'
                }}
                onClick={() => setSelectedPair(pair)}
                whileHover={{ scale: 1.1 }}
              >
                {/* Left Backbone */}
                <div className="w-4 h-4 rounded-full bg-primary/50 shadow-[0_0_10px_hsl(var(--primary))] absolute -left-2" />
                
                {/* Rungs */}
                <div className="w-full h-full flex">
                  <div className="h-full flex-1 rounded-l-full transition-colors duration-300" style={{ backgroundColor: mutationMode && index === 3 ? '#ff0000' : pair.color1, opacity: 0.8 }} />
                  <div className="h-full flex-1 rounded-r-full transition-colors duration-300" style={{ backgroundColor: mutationMode && index === 3 ? '#ff0000' : pair.color2, opacity: 0.8 }} />
                </div>

                {/* Right Backbone */}
                <div className="w-4 h-4 rounded-full bg-primary/50 shadow-[0_0_10px_hsl(var(--primary))] absolute -right-2" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Info Panel */}
        <div className="flex-1 max-w-md bg-card/40 backdrop-blur-xl border border-primary/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4 flex items-center gap-3">
              <Dna className="w-8 h-8 text-primary" />
              The Code of Life
            </h2>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Deoxyribonucleic acid is a polymer composed of two polynucleotide chains that coil around each other to form a double helix.
            </p>

            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-lg bg-background/50 border border-border">
                <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Selected Base Pair
                </div>
                <div className="text-xl font-mono text-foreground font-bold">
                  {selectedPair ? selectedPair.code : 'Select a pair'}
                </div>
              </div>
            </div>

            <button 
              className={`w-full py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${mutationMode ? 'bg-destructive text-destructive-foreground shadow-[0_0_20px_hsl(var(--destructive)/0.5)]' : 'bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30'}`}
              onClick={() => setMutationMode(!mutationMode)}
            >
              <Microscope className="w-5 h-5" />
              {mutationMode ? 'Revert Mutation' : 'Simulate Mutation'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
