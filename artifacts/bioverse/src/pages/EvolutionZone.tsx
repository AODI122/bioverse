import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Clock, FlaskConical, Zap } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

const COLOR = '#aa00ff';

const ERAS = [
  { id: 'precambrian', name: 'Precambrian', years: '4.6B - 541M ya', desc: 'Formation of Earth, first single-celled life, oxygenation of the atmosphere.', color: '#aa00ff' },
  { id: 'paleozoic', name: 'Paleozoic', years: '541M - 252M ya', desc: 'Cambrian explosion, early fish, land plants, and amphibians.', color: '#00d4ff' },
  { id: 'mesozoic', name: 'Mesozoic', years: '252M - 66M ya', desc: 'Age of reptiles, first dinosaurs, mammals, and birds.', color: '#00ff88' },
  { id: 'cenozoic', name: 'Cenozoic', years: '66M ya - Present', desc: 'Age of mammals, early humans, modern flora and fauna.', color: '#ff0088' },
];

const KEY_FACTS = [
  'Life on Earth is ~3.8 billion years old',
  'Darwin published On the Origin of Species in 1859',
  'Natural selection favors traits that improve survival and reproduction',
  'Humans share ~98.7% of DNA with chimpanzees',
  'The Cambrian explosion saw most animal phyla appear in ~20 million years',
  'Mass extinctions have occurred at least 5 times in Earth\'s history',
];

export default function EvolutionZone() {
  const [activeEra, setActiveEra] = useState(ERAS[0]);
  const [showFacts, setShowFacts] = useState(false);
  const constraintsRef = useRef(null);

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
          <span style={{ color: COLOR }} className="font-bold">EVOLUTION</span>
        </div>
      </div>

      <div className="absolute top-6 right-6 z-50">
        <Link href="/quiz/evolution">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-all"
            style={{ background: COLOR, color: '#fff' }}>
            <FlaskConical className="w-4 h-4" /> Take Quiz
          </button>
        </Link>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        <div className="text-center mb-12 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div key={activeEra.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}>
              <h2 className="text-5xl font-bold mb-4" style={{ color: activeEra.color, textShadow: `0 0 20px ${activeEra.color}80` }}>
                {activeEra.name}
              </h2>
              <div className="flex items-center justify-center gap-2 text-muted-foreground font-mono mb-4">
                <Clock className="w-4 h-4" /> {activeEra.years}
              </div>
              <p className="text-lg text-foreground/80 leading-relaxed">{activeEra.desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-full max-w-5xl relative mb-12" ref={constraintsRef}>
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2 rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-primary via-accent to-secondary"
              animate={{ x: ['-100%', '100%'] }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }} />
          </div>
          <div className="relative flex justify-between">
            {ERAS.map((era) => {
              const isActive = activeEra.id === era.id;
              return (
                <button key={era.id} onClick={() => setActiveEra(era)} className="relative group outline-none">
                  <motion.div
                    className="w-6 h-6 rounded-full border-4 border-background relative z-10 transition-colors"
                    style={{ backgroundColor: isActive ? era.color : 'hsl(var(--muted))', boxShadow: isActive ? `0 0 20px ${era.color}` : 'none' }}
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

        <div className="w-full max-w-2xl">
          <button onClick={() => setShowFacts(!showFacts)}
            className="w-full p-4 rounded-xl border border-border bg-card/40 backdrop-blur flex items-center justify-between hover:bg-card transition-colors">
            <div className="flex items-center gap-2 font-bold" style={{ color: COLOR }}>
              <Zap className="w-4 h-4" /> Key Facts
            </div>
            <span className="text-muted-foreground">{showFacts ? '−' : '+'}</span>
          </button>
          <AnimatePresence>
            {showFacts && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden">
                <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
                  {KEY_FACTS.map((f, i) => (
                    <motion.div key={i} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-2 p-3 rounded-lg bg-card/30 border border-border text-sm">
                      <span style={{ color: COLOR }}>▸</span>
                      <span className="text-muted-foreground">{f}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
