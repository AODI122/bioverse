import React from 'react';
import { motion } from 'framer-motion';
import { ZoneOrb } from '@/components/ZoneOrb';
import { ParticleField } from '@/components/ParticleField';

const ZONES = [
  { id: 'cell', name: 'The Cell', description: 'Explore the building blocks of life.', color: '#00ff88', href: '/zone/cell' },
  { id: 'dna', name: 'Genetics', description: 'Dive into the code of existence.', color: '#00d4ff', href: '/zone/dna' },
  { id: 'body', name: 'Human Body', description: 'Discover intricate physiological systems.', color: '#ff0088', href: '/zone/body' },
  { id: 'ecosystem', name: 'Ecosystems', description: 'Witness the web of life in action.', color: '#ffd400', href: '/zone/ecosystem' },
  { id: 'evolution', name: 'Evolution', description: 'Journey through the timeline of life.', color: '#aa00ff', href: '/zone/evolution' },
];

export default function BiologyUniverse() {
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

      <motion.div 
        className="z-10 text-center mb-16"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4"
            style={{ textShadow: '0 0 20px hsl(var(--primary) / 0.5)' }}>
          BIOLOGY UNIVERSE
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">Select a world to begin your journey through the scales of life.</p>
      </motion.div>

      <div className="relative z-10 flex flex-wrap justify-center gap-8 md:gap-16 max-w-6xl px-4">
        {ZONES.map((zone, i) => (
          <ZoneOrb key={zone.id} {...zone} delay={0.8 + i * 0.2} />
        ))}
      </div>
    </motion.div>
  );
}
