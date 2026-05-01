import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { ArrowLeft, Search, BookOpen, Beaker, Leaf, Dna, Activity, Globe, Microscope, FlaskConical } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';
import { useListTopics } from '@workspace/api-client-react';

const ZONE_ICONS: Record<string, React.ReactNode> = {
  'Cell Biology': <Beaker className="w-5 h-5" />,
  'Genetics': <Dna className="w-5 h-5" />,
  'Human Body': <Activity className="w-5 h-5" />,
  'Ecology': <Globe className="w-5 h-5" />,
  'Evolution': <BookOpen className="w-5 h-5" />,
  'Microbiology': <Microscope className="w-5 h-5" />,
  'Botany': <Leaf className="w-5 h-5" />,
};

const ZONE_ROUTES: Record<string, string> = {
  'cell': '/zone/cell',
  'genetics': '/zone/dna',
  'dna': '/zone/dna',
  'human-body': '/zone/body',
  'ecosystem': '/zone/ecosystem',
  'evolution': '/zone/evolution',
  'microbiology': '/zone/microbiology',
  'botany': '/zone/botany',
};

export default function SearchPage() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split('?')[1] ?? '');
  const initialQuery = params.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [submittedQuery, setSubmittedQuery] = useState(initialQuery);

  const { data: topics, isLoading } = useListTopics(
    { search: submittedQuery || undefined },
    { query: { enabled: true } }
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query);
  };

  return (
    <motion.div
      className="min-h-screen bg-background relative overflow-hidden text-foreground"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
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
          <span className="text-primary font-bold">SEARCH</span>
        </div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-16">
        {/* Search Input */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-6">
            Explore Topics
          </h1>
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search biology topics..."
              autoFocus
              className="w-full px-5 py-4 pl-14 rounded-2xl bg-card/60 backdrop-blur border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_20px_hsl(var(--primary)/0.2)] transition-all text-base"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <button
              type="submit"
              className="absolute right-4 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Search
            </button>
          </form>
        </motion.div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-24 rounded-2xl bg-card/40 border border-border animate-pulse" />
              ))}
            </motion.div>
          ) : topics && topics.length > 0 ? (
            <motion.div key="results" className="flex flex-col gap-4">
              <p className="text-sm text-muted-foreground font-mono mb-2">
                {topics.length} RESULT{topics.length !== 1 ? 'S' : ''} FOR "{submittedQuery || 'ALL TOPICS'}"
              </p>
              {topics.map((topic, i) => {
                const route = ZONE_ROUTES[topic.slug] ?? `/zone/${topic.slug}`;
                return (
                  <motion.div
                    key={topic.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link href={route}>
                      <div className="group p-6 rounded-2xl bg-card/50 backdrop-blur border border-border hover:border-primary hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)] transition-all cursor-pointer">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-primary/10 text-primary mt-0.5 flex-shrink-0">
                            {ZONE_ICONS[topic.category] ?? <BookOpen className="w-5 h-5" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                                {topic.title}
                              </h3>
                              <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 font-mono flex-shrink-0">
                                {topic.category}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                              {topic.description}
                            </p>
                            {topic.keyFacts && topic.keyFacts.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-2">
                                {topic.keyFacts.slice(0, 2).map((fact, fi) => (
                                  <span key={fi} className="text-xs px-2 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
                                    {fact.length > 50 ? fact.slice(0, 50) + '…' : fact}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0">
                            →
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : submittedQuery ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="text-center py-16">
              <FlaskConical className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground font-mono">No topics found for "{submittedQuery}"</p>
              <p className="text-sm text-muted-foreground mt-2">Try: cell, dna, evolution, ecosystem...</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
