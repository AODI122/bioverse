import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoneOrb } from '@/components/ZoneOrb';
import { ParticleField } from '@/components/ParticleField';
import { Search, Sun, Moon } from 'lucide-react';
import { useLocation } from 'wouter';
import { useTheme } from '@/hooks/use-theme';

const ZONES = [
  { id: 'cell', name: 'The Cell', description: 'Explore the building blocks of life.', color: '#00ff88', href: '/zone/cell' },
  { id: 'dna', name: 'Genetics', description: 'Dive into the code of existence.', color: '#00d4ff', href: '/zone/dna' },
  { id: 'body', name: 'Human Body', description: 'Discover intricate physiological systems.', color: '#ff0088', href: '/zone/body' },
  { id: 'ecosystem', name: 'Ecosystems', description: 'Witness the web of life in action.', color: '#ffd400', href: '/zone/ecosystem' },
  { id: 'evolution', name: 'Evolution', description: 'Journey through the timeline of life.', color: '#aa00ff', href: '/zone/evolution' },
  { id: 'microbiology', name: 'Microbiology', description: 'Enter the invisible world of microbes.', color: '#ff6b35', href: '/zone/microbiology' },
  { id: 'botany', name: 'Botany', description: 'Uncover the secret life of plants.', color: '#7fff00', href: '/zone/botany' },
  { id: 'human3d', name: 'Human 3D', description: 'Explore the body in interactive 3D.', color: '#ff6b6b', href: '/zone/human3d' },
];

export default function BiologyUniverse() {
  const [search, setSearch] = useState('');
  const [, navigate] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 1 }}
    >
      <ParticleField />

      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 60%)'
      }} />

      {/* Top bar */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-2 rounded-full bg-card/50 backdrop-blur border border-border text-foreground hover:border-primary transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
        </motion.button>
      </div>

      <motion.div
        className="z-10 text-center mb-12"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <h1
          className="text-4xl md:text-6xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4"
          style={{ textShadow: '0 0 20px hsl(var(--primary) / 0.5)' }}
        >
          BIOLOGY UNIVERSE
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8">
          Select a world to begin your journey through the scales of life.
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="relative max-w-md mx-auto">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search topics..."
            className="w-full px-5 py-3 pl-12 rounded-full bg-card/60 backdrop-blur border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_15px_hsl(var(--primary)/0.3)] transition-all text-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-opacity"
          >
            Go
          </button>
        </form>
      </motion.div>

      <div className="relative z-10 flex flex-wrap justify-center gap-8 md:gap-12 max-w-6xl px-4">
        {ZONES.map((zone, i) => (
          <ZoneOrb key={zone.id} {...zone} delay={0.8 + i * 0.15} />
        ))}
      </div>

      <motion.p
        className="absolute bottom-6 text-xs text-muted-foreground font-mono tracking-widest z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        PRESS ANY ORB TO EXPLORE · SEARCH TO FIND TOPICS
      </motion.p>
    </motion.div>
  );
}
