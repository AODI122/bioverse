import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, FlaskConical, Zap } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

const COLOR = '#00ff88';

const KEY_FACTS = [
  'The average human cell is 10–100 micrometers in diameter',
  'Mitochondria generate ~95% of cell energy as ATP',
  'The nucleus contains ~2 meters of DNA packed into each cell',
  'Cells replicate by dividing through mitosis (body cells) or meiosis (sex cells)',
  'Red blood cells have no nucleus — packed with hemoglobin',
  'The human body contains ~37 trillion cells',
];

const ORGANELLES = [
  { id: 'nucleus', label: 'NUCLEUS', color: '#00d4ff', desc: 'Control center of the cell. Contains DNA and directs all cellular activities.' },
  { id: 'mito', label: 'MITOCHONDRIA', color: '#ff6b35', desc: 'Powerhouse of the cell. Produces ATP energy through cellular respiration.' },
  { id: 'golgi', label: 'GOLGI APPARATUS', color: '#aa00ff', desc: 'Processes and packages proteins for export outside the cell.' },
  { id: 'er', label: 'ENDOPLASMIC\nRETICULUM', color: '#ffd400', desc: 'Transport network of the cell. Rough ER has ribosomes; smooth ER handles lipids.' },
];

export default function CellZone() {
  const [showFacts, setShowFacts] = useState(false);
  const [selectedOrganelle, setSelectedOrganelle] = useState<typeof ORGANELLES[0] | null>(null);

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
          <span style={{ color: COLOR }} className="font-bold">THE CELL</span>
        </div>
      </div>

      {/* Quiz button */}
      <div className="absolute top-6 right-6 z-50">
        <Link href="/quiz/cell">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-all"
            style={{ background: COLOR, color: '#050e1a' }}>
            <FlaskConical className="w-4 h-4" /> Take Quiz
          </button>
        </Link>
      </div>

      <div className="relative z-10 h-screen flex flex-col md:flex-row items-center justify-center p-8 gap-8">
        {/* Cell diagram */}
        <div className="flex-1 flex justify-center items-center">
          <motion.div
            className="relative w-80 h-80 rounded-full border-4 flex items-center justify-center"
            style={{ borderColor: `${COLOR}40`, background: `radial-gradient(circle at 40% 40%, ${COLOR}08 0%, transparent 70%)` }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Nucleus */}
            <motion.button
              className="w-28 h-28 rounded-full border-2 flex items-center justify-center text-xs font-bold tracking-widest"
              style={{ background: '#00d4ff15', borderColor: '#00d4ff', boxShadow: '0 0 30px #00d4ff50', color: '#00d4ff' }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              onClick={() => setSelectedOrganelle(ORGANELLES[0])}
              whileHover={{ scale: 1.1 }}
            >
              NUCLEUS
            </motion.button>

            {/* Mitochondria */}
            <motion.button
              className="absolute top-10 left-8 w-16 h-8 rounded-full border flex items-center justify-center text-[10px] font-bold"
              style={{ background: '#ff6b3520', borderColor: '#ff6b35', boxShadow: '0 0 15px #ff6b3550', color: '#ff6b35' }}
              animate={{ rotate: 360, x: [0, 10, 0] }}
              transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, x: { duration: 3, repeat: Infinity } }}
              onClick={() => setSelectedOrganelle(ORGANELLES[1])}
              whileHover={{ scale: 1.2 }}
            >ATP</motion.button>

            <motion.button
              className="absolute bottom-12 right-10 w-16 h-8 rounded-full border flex items-center justify-center text-[10px] font-bold"
              style={{ background: '#ff6b3520', borderColor: '#ff6b35', boxShadow: '0 0 15px #ff6b3550', color: '#ff6b35' }}
              animate={{ rotate: -360, y: [0, -10, 0] }}
              transition={{ rotate: { duration: 15, repeat: Infinity, ease: 'linear' }, y: { duration: 4, repeat: Infinity } }}
              onClick={() => setSelectedOrganelle(ORGANELLES[1])}
              whileHover={{ scale: 1.2 }}
            >ATP</motion.button>

            {/* Golgi */}
            <motion.button
              className="absolute top-16 right-6 text-[10px] font-bold px-2 py-1 rounded border"
              style={{ background: '#aa00ff15', borderColor: '#aa00ff', color: '#aa00ff' }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              onClick={() => setSelectedOrganelle(ORGANELLES[2])}
              whileHover={{ scale: 1.2 }}
            >GOLGI</motion.button>

            {/* ER */}
            <motion.button
              className="absolute bottom-16 left-6 text-[10px] font-bold px-2 py-1 rounded border"
              style={{ background: '#ffd40015', borderColor: '#ffd400', color: '#ffd400' }}
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              onClick={() => setSelectedOrganelle(ORGANELLES[3])}
              whileHover={{ scale: 1.2 }}
            >ER</motion.button>

            {/* Orbit rings */}
            <motion.div className="absolute inset-[-15%] rounded-full border border-white/10"
              animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }} />
            <motion.div className="absolute inset-[-30%] rounded-full border border-white/5"
              animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }} />
          </motion.div>
        </div>

        {/* Info panel */}
        <div className="flex-1 max-w-md flex flex-col gap-4">
          <h2 className="text-3xl font-bold" style={{ color: COLOR }}>Cellular Structure</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The cell is the basic structural and functional unit of all forms of life. Every organelle works in harmony to sustain existence. Click any part of the cell to learn more.
          </p>

          {/* Selected organelle info */}
          <AnimatePresence mode="wait">
            {selectedOrganelle && (
              <motion.div key={selectedOrganelle.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="p-4 rounded-xl border bg-card/50 backdrop-blur"
                style={{ borderColor: `${selectedOrganelle.color}60` }}>
                <h3 className="font-bold text-sm font-mono mb-1" style={{ color: selectedOrganelle.color }}>
                  {selectedOrganelle.label}
                </h3>
                <p className="text-muted-foreground text-sm">{selectedOrganelle.desc}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Key facts */}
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
                <div className="flex flex-col gap-2">
                  {KEY_FACTS.map((f, i) => (
                    <motion.div key={i} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-2 p-3 rounded-lg bg-card/30 border border-border text-sm">
                      <span style={{ color: COLOR }} className="flex-shrink-0 mt-0.5">▸</span>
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
