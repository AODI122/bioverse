import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Microscope, Zap, Shield, FlaskConical } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

const COLOR = '#ff6b35';

const MICROBES = [
  { id: 'bacteria', name: 'Bacteria', icon: '🦠', size: 'w-20 h-20', color: '#ff6b35', desc: 'Single-celled prokaryotes. Can be harmful or helpful. Key to gut health and decomposition.' },
  { id: 'virus', name: 'Virus', icon: '🔬', size: 'w-14 h-14', color: '#00d4ff', desc: 'Not technically alive. Hijack host cells to replicate. Sizes range from 20–300nm.' },
  { id: 'fungi', name: 'Fungi', icon: '🍄', size: 'w-16 h-16', color: '#7fff00', desc: 'Eukaryotic decomposers. Include yeasts, molds, and mushrooms.' },
  { id: 'protozoa', name: 'Protozoa', icon: '🔵', size: 'w-18 h-18', color: '#ffd400', desc: 'Single-celled eukaryotes. Often motile. Includes amoeba and plasmodium (malaria).' },
];

const KEY_FACTS = [
  'The human body contains ~38 trillion bacteria',
  'Viruses are 100x smaller than bacteria',
  'Penicillin was discovered from mold in 1928',
  'Bacteria can double in number every 20 minutes',
  'Microbes produce 50% of Earth\'s oxygen',
  'Your gut microbiome weighs about 2 kg',
];

export default function MicrobiologyZone() {
  const [selected, setSelected] = useState<typeof MICROBES[0] | null>(MICROBES[0]);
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

      {/* Nav */}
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
          <span style={{ color: COLOR }} className="font-bold">MICROBIOLOGY</span>
        </div>
      </div>

      {/* Quiz button */}
      <div className="absolute top-6 right-6 z-50">
        <Link href="/quiz/microbiology">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all hover:opacity-90"
            style={{ background: COLOR, color: '#050e1a' }}>
            <FlaskConical className="w-4 h-4" /> Take Quiz
          </button>
        </Link>
      </div>

      <div className="relative z-10 h-screen flex flex-col md:flex-row items-center justify-center p-8 gap-12">
        {/* Microscope view */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-80 h-80">
            {/* Microscope circle */}
            <motion.div
              className="w-full h-full rounded-full border-4 flex items-center justify-center relative"
              style={{ borderColor: `${COLOR}40`, background: `radial-gradient(circle, ${COLOR}05 0%, transparent 70%)` }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Crosshairs */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                <div className="w-full h-px" style={{ background: COLOR }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                <div className="h-full w-px" style={{ background: COLOR }} />
              </div>

              {/* Floating microbes */}
              {MICROBES.map((m, i) => (
                <motion.button
                  key={m.id}
                  onClick={() => setSelected(m)}
                  className={`absolute text-3xl cursor-pointer ${selected?.id === m.id ? 'scale-125' : 'scale-100'}`}
                  style={{
                    left: `${20 + i * 20}%`,
                    top: `${15 + (i % 2) * 40}%`,
                    filter: selected?.id === m.id ? `drop-shadow(0 0 12px ${m.color})` : 'none',
                    transition: 'transform 0.3s, filter 0.3s'
                  }}
                  animate={{ y: [0, -8 - i * 3, 0], x: [0, 5 - i * 2, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                  whileHover={{ scale: 1.4 }}
                >
                  {m.icon}
                </motion.button>
              ))}
            </motion.div>

            {/* Lens ring */}
            <motion.div
              className="absolute inset-[-12px] rounded-full border border-white/5"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-[-24px] rounded-full border border-white/5"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </div>

        {/* Info panel */}
        <div className="flex-1 max-w-md">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"
            style={{ color: COLOR }}>
            <Microscope className="w-8 h-8" />
            Microbiology
          </h2>

          {/* Microbe selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {MICROBES.map(m => (
              <button key={m.id} onClick={() => setSelected(m)}
                className={`p-3 rounded-xl border text-left transition-all ${selected?.id === m.id ? 'border-current bg-current/10' : 'border-border bg-card/40 hover:bg-card'}`}
                style={selected?.id === m.id ? { color: m.color, borderColor: m.color } : {}}>
                <div className="text-2xl mb-1">{m.icon}</div>
                <div className="font-bold text-sm">{m.name}</div>
              </button>
            ))}
          </div>

          {/* Selected info */}
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="p-5 rounded-2xl bg-card/50 backdrop-blur border border-border mb-4">
                <h3 className="font-bold text-lg mb-2" style={{ color: selected.color }}>{selected.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{selected.desc}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Key Facts toggle */}
          <button onClick={() => setShowFacts(!showFacts)}
            className="w-full p-4 rounded-xl border border-border bg-card/40 flex items-center justify-between hover:bg-card transition-colors">
            <div className="flex items-center gap-2 font-bold" style={{ color: COLOR }}>
              <Zap className="w-4 h-4" /> Key Facts
            </div>
            <span className="text-muted-foreground">{showFacts ? '−' : '+'}</span>
          </button>
          <AnimatePresence>
            {showFacts && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden">
                <div className="pt-2 flex flex-col gap-2">
                  {KEY_FACTS.map((f, i) => (
                    <motion.div key={i} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-2 p-3 rounded-lg bg-card/30 border border-border text-sm">
                      <Shield className="w-3 h-3 flex-shrink-0 mt-1" style={{ color: COLOR }} />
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
