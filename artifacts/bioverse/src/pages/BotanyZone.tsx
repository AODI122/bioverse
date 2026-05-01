import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Leaf, Sun, Droplets, Zap, FlaskConical } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';

const COLOR = '#7fff00';

const PLANT_PARTS = [
  { id: 'leaf', name: 'Leaf', emoji: '🍃', desc: 'Site of photosynthesis. Stomata allow gas exchange. Chlorophyll gives the green color.', x: '50%', y: '15%' },
  { id: 'stem', name: 'Stem', emoji: '🪴', desc: 'Structural support and transport highway. Xylem carries water up; phloem carries sugars down.', x: '50%', y: '45%' },
  { id: 'root', name: 'Root', emoji: '🌱', desc: 'Anchors the plant and absorbs water and minerals. Root hairs massively increase surface area.', x: '50%', y: '75%' },
  { id: 'flower', name: 'Flower', emoji: '🌸', desc: 'Reproductive structure. Attracts pollinators. Contains stamens (male) and pistils (female).', x: '80%', y: '10%' },
];

const KEY_FACTS = [
  'Plants produce ~50% of Earth\'s oxygen via photosynthesis',
  'The oldest living tree is ~5,000 years old (Bristlecone Pine)',
  'Some plants can communicate through chemical signals',
  'Photosynthesis converts CO₂ + H₂O + light → glucose + O₂',
  'There are ~390,000 known plant species',
  'The Venus flytrap can snap shut in 0.1 seconds',
];

const PHOTOSYNTHESIS_STEPS = [
  { label: 'Light Absorption', color: '#ffd400', desc: 'Chlorophyll absorbs sunlight' },
  { label: 'Water Splitting', color: '#00d4ff', desc: 'H₂O → O₂ + H⁺ + e⁻' },
  { label: 'CO₂ Fixation', color: COLOR, desc: 'Calvin cycle builds glucose' },
];

export default function BotanyZone() {
  const [selected, setSelected] = useState<typeof PLANT_PARTS[0] | null>(PLANT_PARTS[0]);
  const [showFacts, setShowFacts] = useState(false);
  const [photoStep, setPhotoStep] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') window.history.back();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setPhotoStep(s => (s + 1) % PHOTOSYNTHESIS_STEPS.length), 2000);
    return () => clearInterval(t);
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
          <span style={{ color: COLOR }} className="font-bold">BOTANY</span>
        </div>
      </div>

      {/* Quiz button */}
      <div className="absolute top-6 right-6 z-50">
        <Link href="/quiz/botany">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all hover:opacity-90"
            style={{ background: COLOR, color: '#050e1a' }}>
            <FlaskConical className="w-4 h-4" /> Take Quiz
          </button>
        </Link>
      </div>

      <div className="relative z-10 h-screen flex flex-col md:flex-row items-center justify-center p-8 gap-12">
        {/* Plant diagram */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-72 h-96">
            {/* Plant SVG */}
            <svg viewBox="0 0 100 280" className="w-full h-full" style={{ filter: `drop-shadow(0 0 20px ${COLOR}30)` }}>
              {/* Roots */}
              <path d="M50 220 L30 260 M50 220 L70 260 M50 230 L20 270 M50 230 L80 270 M50 240 L50 270"
                stroke="#7fff0060" strokeWidth="2" fill="none" />
              {/* Stem */}
              <rect x="47" y="100" width="6" height="120" rx="3"
                fill={`${COLOR}80`} />
              {/* Leaves */}
              <ellipse cx="30" cy="130" rx="20" ry="10" fill={`${COLOR}60`} transform="rotate(-30 30 130)" />
              <ellipse cx="70" cy="150" rx="20" ry="10" fill={`${COLOR}60`} transform="rotate(30 70 150)" />
              <ellipse cx="25" cy="170" rx="15" ry="8" fill={`${COLOR}50`} transform="rotate(-20 25 170)" />
              {/* Flower */}
              <circle cx="50" cy="50" r="20" fill="#ff008860" />
              <circle cx="50" cy="50" r="10" fill="#ffd40080" />
              <circle cx="50" cy="30" r="8" fill="#ff008840" />
              <circle cx="65" cy="42" r="8" fill="#ff008840" />
              <circle cx="65" cy="58" r="8" fill="#ff008840" />
              <circle cx="35" cy="42" r="8" fill="#ff008840" />
              <circle cx="35" cy="58" r="8" fill="#ff008840" />
              {/* Ground line */}
              <line x1="10" y1="220" x2="90" y2="220" stroke="hsl(var(--border))" strokeWidth="1" />
            </svg>

            {/* Clickable hotspots */}
            {PLANT_PARTS.map(part => (
              <motion.button
                key={part.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: part.x, top: part.y }}
                onClick={() => setSelected(part)}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 transition-all ${selected?.id === part.id ? 'scale-125' : ''}`}
                  style={{
                    background: selected?.id === part.id ? `${COLOR}30` : 'hsl(var(--card))',
                    borderColor: selected?.id === part.id ? COLOR : 'hsl(var(--border))',
                    boxShadow: selected?.id === part.id ? `0 0 12px ${COLOR}60` : 'none'
                  }}>
                  {part.emoji}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Info panel */}
        <div className="flex-1 max-w-md">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3" style={{ color: COLOR }}>
            <Leaf className="w-8 h-8" /> Botany
          </h2>

          {/* Selected part info */}
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="p-5 rounded-2xl bg-card/50 border border-border mb-4">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2" style={{ color: COLOR }}>
                  {selected.emoji} {selected.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{selected.desc}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Photosynthesis steps */}
          <div className="p-4 rounded-xl bg-card/40 border border-border mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Sun className="w-4 h-4" style={{ color: COLOR }} />
              <span className="text-sm font-bold" style={{ color: COLOR }}>Photosynthesis</span>
            </div>
            <div className="flex gap-2">
              {PHOTOSYNTHESIS_STEPS.map((step, i) => (
                <motion.div key={i}
                  className="flex-1 p-2 rounded-lg text-center text-xs border transition-all"
                  animate={{ borderColor: photoStep === i ? step.color : 'hsl(var(--border))',
                    backgroundColor: photoStep === i ? `${step.color}15` : 'transparent' }}
                >
                  <div className="font-bold" style={{ color: photoStep === i ? step.color : undefined }}>{step.label}</div>
                  <div className="text-muted-foreground mt-1 hidden sm:block">{step.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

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
                <div className="pt-2 flex flex-col gap-2">
                  {KEY_FACTS.map((f, i) => (
                    <motion.div key={i} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-2 p-3 rounded-lg bg-card/30 border border-border text-sm">
                      <Leaf className="w-3 h-3 flex-shrink-0 mt-1" style={{ color: COLOR }} />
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
