import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Activity, Brain, Wind, FlaskConical, Zap } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

const COLOR = '#ff0088';
type SystemType = 'circulatory' | 'nervous' | 'respiratory' | null;

const KEY_FACTS = [
  'The heart beats ~100,000 times per day',
  'The brain has ~86 billion neurons',
  'Adults breathe ~20,000 times per day',
  'Blood travels 60,000 miles of vessels in your body',
  'The human body has 206 bones',
  'Your lungs have a surface area the size of a tennis court',
];

export default function BodyZone() {
  const [activeSystem, setActiveSystem] = useState<SystemType>('circulatory');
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
          <span style={{ color: COLOR }} className="font-bold">HUMAN BODY</span>
        </div>
      </div>

      <div className="absolute top-6 right-6 z-50">
        <Link href="/quiz/body">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-all"
            style={{ background: COLOR, color: '#fff' }}>
            <FlaskConical className="w-4 h-4" /> Take Quiz
          </button>
        </Link>
      </div>

      <div className="relative z-10 h-screen flex flex-col md:flex-row items-center justify-center p-8 gap-12">
        <div className="flex-1 flex justify-center items-center h-full relative">
          <motion.div className="relative w-64 h-[500px]" animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
            <svg viewBox="0 0 100 300" className="w-full h-full opacity-20">
              <path d="M50 10 C55 10, 60 15, 60 25 C60 35, 55 40, 50 40 C45 40, 40 35, 40 25 C40 15, 45 10, 50 10 Z M40 45 L60 45 C75 45, 80 50, 85 80 L90 140 C90 145, 85 150, 80 140 L70 90 L70 150 C70 160, 65 170, 65 200 L65 280 C65 290, 55 290, 55 280 L55 170 L45 170 L45 280 C45 290, 35 290, 35 280 L35 200 C35 170, 30 160, 30 150 L30 90 L20 140 C15 150, 10 145, 10 140 L15 80 C20 50, 25 45, 40 45 Z"
                fill="hsl(var(--primary))" />
            </svg>
            <AnimatePresence>
              {activeSystem === 'circulatory' && (
                <motion.div className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_20px_#ef4444]"
                    animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
                  <svg className="absolute inset-0 w-full h-full stroke-red-500/50 fill-none stroke-[0.5]" viewBox="0 0 100 300">
                    <path d="M50 45 L50 150 M50 60 L70 90 M50 60 L30 90 M50 150 L65 280 M50 150 L35 280" />
                  </svg>
                </motion.div>
              )}
              {activeSystem === 'nervous' && (
                <motion.div className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.div className="absolute top-8 w-8 h-8 bg-blue-400 rounded-full shadow-[0_0_20px_#60a5fa] blur-[2px]"
                    animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.5, repeat: Infinity }} />
                  <svg className="absolute inset-0 w-full h-full stroke-blue-400/60 fill-none stroke-[0.5]" viewBox="0 0 100 300">
                    <path d="M50 25 L50 280 M50 70 L85 140 M50 70 L15 140 M50 200 L65 280 M50 200 L35 280" strokeDasharray="2 2" />
                  </svg>
                </motion.div>
              )}
              {activeSystem === 'respiratory' && (
                <motion.div className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.div className="absolute top-16 flex gap-2"
                    animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
                    <div className="w-6 h-10 bg-cyan-300/40 rounded-full blur-[2px]" />
                    <div className="w-6 h-10 bg-cyan-300/40 rounded-full blur-[2px]" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="flex-1 max-w-sm flex flex-col gap-3">
          <h2 className="text-3xl font-bold mb-2" style={{ color: COLOR }}>Physiology</h2>

          {[
            { id: 'circulatory', label: 'Circulatory System', desc: 'Transports oxygen, nutrients, and hormones.', icon: <Activity />, color: '#ef4444' },
            { id: 'nervous', label: 'Nervous System', desc: 'Coordinates actions by transmitting signals.', icon: <Brain />, color: '#60a5fa' },
            { id: 'respiratory', label: 'Respiratory System', desc: 'Facilitates gas exchange with the environment.', icon: <Wind />, color: '#22d3ee' },
          ].map(sys => (
            <button key={sys.id}
              className={`p-5 rounded-xl border text-left transition-all flex items-center gap-4 ${activeSystem === sys.id ? 'border-current' : 'bg-card/50 border-border hover:bg-card'}`}
              style={activeSystem === sys.id ? { backgroundColor: `${sys.color}15`, borderColor: sys.color } : {}}
              onClick={() => setActiveSystem(sys.id as SystemType)}
            >
              <div className={`p-3 rounded-full`} style={activeSystem === sys.id ? { background: `${sys.color}20`, color: sys.color } : { background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))' }}>
                {sys.icon}
              </div>
              <div>
                <h3 className="font-bold" style={activeSystem === sys.id ? { color: sys.color } : {}}>{sys.label}</h3>
                <p className="text-sm text-muted-foreground mt-1">{sys.desc}</p>
              </div>
            </button>
          ))}

          <button onClick={() => setShowFacts(!showFacts)}
            className="w-full p-3 rounded-xl border border-border bg-card/40 flex items-center justify-between hover:bg-card transition-colors text-sm">
            <div className="flex items-center gap-2 font-bold" style={{ color: COLOR }}>
              <Zap className="w-4 h-4" /> Key Facts
            </div>
            <span className="text-muted-foreground">{showFacts ? '−' : '+'}</span>
          </button>
          <AnimatePresence>
            {showFacts && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden">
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
    </motion.div>
  );
}
