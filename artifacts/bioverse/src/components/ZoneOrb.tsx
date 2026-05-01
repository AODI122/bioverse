import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';

interface ZoneOrbProps {
  id: string;
  name: string;
  description: string;
  color: string;
  href: string;
  delay?: number;
}

export function ZoneOrb({ id, name, description, color, href, delay = 0 }: ZoneOrbProps) {
  return (
    <Link href={href}>
      <motion.div
        className="relative group cursor-pointer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay, duration: 0.8, type: "spring" }}
      >
        <motion.div
          className="w-32 h-32 md:w-48 md:h-48 rounded-full flex items-center justify-center relative z-10"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${color} 0%, transparent 80%)`,
            boxShadow: `0 0 40px ${color}40, inset 0 0 20px ${color}80`
          }}
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 360],
          }}
          transition={{
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 20, repeat: Infinity, ease: "linear" }
          }}
          whileHover={{ scale: 1.15 }}
        >
          <div className="absolute inset-0 bg-background/40 rounded-full backdrop-blur-sm" />
          
          <div className="relative z-20 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
            <h3 className="text-lg font-bold text-white mb-1" style={{ textShadow: `0 0 10px ${color}` }}>{name}</h3>
            <p className="text-xs text-white/80">{description}</p>
          </div>
        </motion.div>
        
        {/* Orbit Rings */}
        <motion.div 
          className="absolute inset-[-20%] rounded-full border border-white/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-[-40%] rounded-full border border-white/5"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
    </Link>
  );
}
