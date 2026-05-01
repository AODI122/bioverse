import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useParams } from 'wouter';
import { ArrowLeft, CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';
import { useGetQuiz, useSaveScore } from '@workspace/api-client-react';

const ZONE_COLORS: Record<string, string> = {
  cell: '#00ff88',
  dna: '#00d4ff',
  body: '#ff0088',
  ecosystem: '#ffd400',
  evolution: '#aa00ff',
  microbiology: '#ff6b35',
  botany: '#7fff00',
};

function getGrade(pct: number) {
  if (pct >= 90) return { label: 'Excellent!', color: '#00ff88' };
  if (pct >= 70) return { label: 'Great Job!', color: '#00d4ff' };
  if (pct >= 50) return { label: 'Good Effort!', color: '#ffd400' };
  return { label: 'Keep Studying!', color: '#ff6b35' };
}

export default function QuizPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const color = ZONE_COLORS[topicId] ?? '#00d4ff';

  const { data: quiz, isLoading, error } = useGetQuiz(topicId, {
    query: { enabled: !!topicId }
  });

  const saveScore = useSaveScore();

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [playerName, setPlayerName] = useState(() => localStorage.getItem('bioverse-name') ?? '');
  const [nameEntered, setNameEntered] = useState(() => !!localStorage.getItem('bioverse-name'));
  const [scoreSaved, setScoreSaved] = useState(false);

  const questions = quiz?.questions ?? [];
  const question = questions[current];
  const percentage = Math.round((score / questions.length) * 100);
  const grade = getGrade(percentage);

  const handleSelect = (idx: number) => {
    if (confirmed) return;
    setSelected(idx);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
    if (selected === question.correctIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setDone(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  const handleSaveScore = async () => {
    const name = playerName.trim() || 'Anonymous';
    localStorage.setItem('bioverse-name', name);
    // Save to localStorage
    const key = `bioverse-scores-${topicId}`;
    const existing = JSON.parse(localStorage.getItem(key) ?? '[]');
    existing.unshift({ name, score, total: questions.length, percentage, date: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing.slice(0, 10)));
    // Save to backend
    try {
      await saveScore.mutateAsync({
        data: { topicId, playerName: name, score, totalQuestions: questions.length }
      });
    } catch {}
    setScoreSaved(true);
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setConfirmed(false);
    setScore(0);
    setDone(false);
    setScoreSaved(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <ParticleField />
        <div className="text-center z-10">
          <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground font-mono">LOADING QUIZ...</p>
        </div>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <ParticleField />
        <div className="text-center z-10">
          <p className="text-destructive mb-4">Quiz not found for this topic.</p>
          <Link href={`/zone/${topicId}`}>
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground">Go back</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-background relative overflow-hidden text-foreground"
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      <ParticleField />

      {/* Nav */}
      <div className="absolute top-0 left-0 p-6 z-50 flex items-center gap-4">
        <Link href={`/zone/${topicId}`}>
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer p-2 rounded-full transition-colors"
            style={{ color, border: `1px solid ${color}40` }}>
            <ArrowLeft />
          </motion.div>
        </Link>
        <div className="flex gap-2 text-sm tracking-wider font-mono">
          <span className="text-muted-foreground">UNIVERSE</span>
          <span className="text-accent">/</span>
          <span style={{ color }} className="font-bold">{quiz.topicTitle.toUpperCase()} QUIZ</span>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {/* Name entry */}
          {!nameEntered && !done && (
            <motion.div key="name" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}
              className="w-full max-w-md text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: `${color}20`, border: `2px solid ${color}`, boxShadow: `0 0 30px ${color}40` }}>
                <Trophy className="w-10 h-10" style={{ color }} />
              </div>
              <h2 className="text-3xl font-bold mb-2" style={{ color }}>{quiz.topicTitle} Quiz</h2>
              <p className="text-muted-foreground mb-8">{questions.length} questions · Test your knowledge</p>
              <input
                type="text"
                value={playerName}
                onChange={e => setPlayerName(e.target.value)}
                placeholder="Enter your name (optional)"
                className="w-full px-4 py-3 rounded-xl bg-card/60 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary text-center mb-4"
                onKeyDown={e => { if (e.key === 'Enter') setNameEntered(true); }}
              />
              <button
                onClick={() => { localStorage.setItem('bioverse-name', playerName); setNameEntered(true); }}
                className="w-full py-4 rounded-xl font-bold text-lg transition-all hover:opacity-90"
                style={{ background: color, color: '#050e1a' }}
              >
                Start Quiz
              </button>
            </motion.div>
          )}

          {/* Quiz question */}
          {nameEntered && !done && question && (
            <motion.div key={`q-${current}`} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
              className="w-full max-w-2xl">
              {/* Progress */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: color }}
                    animate={{ width: `${((current + 1) / questions.length) * 100}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <span className="text-sm font-mono text-muted-foreground flex-shrink-0">
                  {current + 1}/{questions.length}
                </span>
              </div>

              {/* Question */}
              <div className="p-8 rounded-2xl bg-card/50 backdrop-blur border border-border mb-6">
                <p className="text-lg md:text-xl font-semibold leading-relaxed">{question.question}</p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 gap-3 mb-6">
                {question.options.map((opt, idx) => {
                  let cls = 'p-5 rounded-xl border text-left transition-all cursor-pointer font-medium ';
                  let style: React.CSSProperties = {};
                  if (!confirmed) {
                    cls += selected === idx
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border bg-card/40 hover:border-primary/50 hover:bg-card text-foreground';
                  } else {
                    if (idx === question.correctIndex) {
                      cls += 'border-green-500 bg-green-500/10 text-green-400';
                    } else if (idx === selected && selected !== question.correctIndex) {
                      cls += 'border-red-500 bg-red-500/10 text-red-400';
                    } else {
                      cls += 'border-border bg-card/20 text-muted-foreground opacity-50';
                    }
                  }
                  return (
                    <motion.button key={idx} className={cls} style={style}
                      onClick={() => handleSelect(idx)}
                      whileHover={!confirmed ? { scale: 1.01 } : {}}
                      whileTap={!confirmed ? { scale: 0.99 } : {}}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full border border-current flex items-center justify-center text-sm flex-shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {opt}
                        {confirmed && idx === question.correctIndex && <CheckCircle className="ml-auto w-5 h-5 text-green-400 flex-shrink-0" />}
                        {confirmed && idx === selected && selected !== question.correctIndex && <XCircle className="ml-auto w-5 h-5 text-red-400 flex-shrink-0" />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {confirmed && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-muted/50 border border-border mb-4 text-sm text-muted-foreground">
                    <span className="font-bold text-foreground">Explanation: </span>{question.explanation}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action button */}
              {!confirmed ? (
                <button
                  onClick={handleConfirm}
                  disabled={selected === null}
                  className="w-full py-4 rounded-xl font-bold text-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: selected !== null ? color : undefined, color: selected !== null ? '#050e1a' : undefined,
                    border: selected === null ? '1px solid hsl(var(--border))' : 'none' }}
                >
                  Confirm Answer
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
                  style={{ background: color, color: '#050e1a' }}
                >
                  {current + 1 >= questions.length ? 'See Results' : 'Next Question'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          )}

          {/* Results screen */}
          {done && (
            <motion.div key="results" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: `${grade.color}20`, border: `3px solid ${grade.color}`, boxShadow: `0 0 40px ${grade.color}40` }}
              >
                <Trophy className="w-14 h-14" style={{ color: grade.color }} />
              </motion.div>

              <h2 className="text-4xl font-bold mb-2" style={{ color: grade.color }}>{grade.label}</h2>
              <div className="text-6xl font-black mb-2" style={{ color: grade.color }}>{percentage}%</div>
              <p className="text-muted-foreground mb-2 font-mono">{score} / {questions.length} CORRECT</p>

              {!scoreSaved ? (
                <div className="mt-6 mb-6 p-4 rounded-2xl bg-card/50 border border-border">
                  <p className="text-sm text-muted-foreground mb-3">Save your score to the leaderboard</p>
                  <input
                    type="text"
                    value={playerName}
                    onChange={e => setPlayerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary text-center mb-3"
                  />
                  <button onClick={handleSaveScore}
                    className="w-full py-3 rounded-xl font-bold transition-all hover:opacity-90"
                    style={{ background: grade.color, color: '#050e1a' }}>
                    Save Score
                  </button>
                </div>
              ) : (
                <div className="mt-6 mb-6 p-4 rounded-2xl bg-green-500/10 border border-green-500/30">
                  <CheckCircle className="w-6 h-6 text-green-400 mx-auto mb-2" />
                  <p className="text-green-400 font-bold">Score saved!</p>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={handleRestart}
                  className="flex-1 py-3 rounded-xl border border-border text-foreground font-bold flex items-center justify-center gap-2 hover:bg-card transition-colors">
                  <RotateCcw className="w-4 h-4" /> Retry
                </button>
                <Link href={`/zone/${topicId}`} className="flex-1">
                  <button className="w-full py-3 rounded-xl font-bold hover:opacity-90 transition-all"
                    style={{ background: color, color: '#050e1a' }}>
                    Back to Topic
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
