import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Dna, Database, Microscope, FlaskConical, Zap } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

const COLOR = '#00d4ff';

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

const KEY_FACTS = [
  'DNA stands for Deoxyribonucleic Acid',
  'Human DNA is ~3.2 billion base pairs long',
  'Humans share 99.9% of DNA with each other',
  'We share ~60% of our DNA with a banana',
  'DNA replication takes about 8 hours in human cells',
  'A mutation is a permanent change in the DNA sequence',
];

export default function DNAZone() {
  const [selectedPair, setSelectedPair] = useState<typeof BASE_PAIRS[0] | null>(null);
  const [mutationMode, setMutationMode] = useState(false);
  const [showFacts, setShowFacts] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') window.history.back();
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

      <div className="absolute top-0 left-0 p-6 z-50 flex items-center gap-4">
        <Link href="/">
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer p-2 rounded-full transition-colors"
            style={{ color: COLOR, border: `1px solid ${COLOR}40` }}>
            <ArrowLeft />
          </motion.div>
        </Link>
        <div className="flex gap-2 text-sm tracking-wider font-mono">
          <span className="text-muted-foreground">UNIVERSE</span>
          <span className="text-accent">/</span>
          <span style={{ color: COLOR }} className="font-bold">DNA & GENETICS</span>
        </div>
      </div>

      <div className="absolute top-6 right-6 z-50">
        <Link href="/quiz/dna">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-all"
            style={{ background: COLOR, color: '#050e1a' }}>
            <FlaskConical className="w-4 h-4" /> Take Quiz
          </button>
        </Link>
      </div>

      <div className="relative z-10 h-screen flex flex-col md:flex-row items-center justify-center p-8 gap-12">
        <div className="flex-1 flex justify-center items-center h-full perspective-[1000px]">
          <motion.div
            className="flex flex-col gap-6"
            animate={{ rotateY: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {BASE_PAIRS.map((pair, index) => (
              <motion.div
                key={index}
                className="relative w-48 h-2 flex items-center justify-between cursor-pointer"
                style={{ transform: `rotateY(${index * 45}deg) translateZ(50px)`, transformStyle: 'preserve-3d' }}
                onClick={() => setSelectedPair(pair)}
                whileHover={{ scale: 1.1 }}
              >
                <div className="w-4 h-4 rounded-full bg-primary/50 shadow-[0_0_10px_hsl(var(--primary))] absolute -left-2" />
                <div className="w-full h-full flex">
                  <div className="h-full flex-1 rounded-l-full transition-colors duration-300"
                    style={{ backgroundColor: mutationMode && index === 3 ? '#ff0000' : pair.color1, opacity: 0.8 }} />
                  <div className="h-full flex-1 rounded-r-full transition-colors duration-300"
                    style={{ backgroundColor: mutationMode && index === 3 ? '#ff0000' : pair.color2, opacity: 0.8 }} />
                </div>
                <div className="w-4 h-4 rounded-full bg-primary/50 shadow-[0_0_10px_hsl(var(--primary))] absolute -right-2" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="flex-1 max-w-md bg-card/40 backdrop-blur-xl border border-border rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3"
              style={{ color: COLOR }}>
              <Dna className="w-8 h-8" /> The Code of Life
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
              DNA is a polymer composed of two polynucleotide chains that coil around each other to form a double helix. Click any rung to inspect that base pair.
            </p>
            <div className="p-4 rounded-lg bg-background/50 border border-border mb-4">
              <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                <Database className="w-4 h-4" /> Selected Base Pair
              </div>
              <div className="text-lg font-mono text-foreground font-bold">
                {selectedPair ? selectedPair.code : 'Click a rung to select'}
              </div>
            </div>
            <button
              className={`w-full py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 transition-all mb-4 ${mutationMode ? 'bg-destructive text-destructive-foreground shadow-[0_0_20px_hsl(var(--destructive)/0.5)]' : 'bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30'}`}
              onClick={() => setMutationMode(!mutationMode)}
            >
              <Microscope className="w-5 h-5" />
              {mutationMode ? 'Revert Mutation' : 'Simulate Mutation'}
            </button>
            <button onClick={() => setShowFacts(!showFacts)}
              className="w-full p-3 rounded-lg border border-border bg-card/40 flex items-center justify-between hover:bg-card transition-colors text-sm">
              <div className="flex items-center gap-2 font-bold" style={{ color: COLOR }}>
                <Zap className="w-4 h-4" /> Key Facts
              </div>
              <span className="text-muted-foreground">{showFacts ? '−' : '+'}</span>
            </button>
            <AnimatePresence>
              {showFacts && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mt-2">
                  <div className="flex flex-col gap-2">
                    {KEY_FACTS.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-card/30 border border-border text-xs">
                        <span style={{ color: COLOR }}>▸</span>
                        <span className="text-muted-foreground">{f}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
