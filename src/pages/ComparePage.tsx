import { AppShell } from '../components/AppShell';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { getStoredResults } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import type { StoredResult, TraitScores } from '../types/domain';



// ── Helper: تحويل TraitScores إلى مصفوفة أسماء ───────────
function traitsToArray(traits: TraitScores): string[] {
  const names: Record<string, string> = {
    leadership: 'Leader',
    impulsiveness: 'Impulsive',
    intelligence: 'Intelligent',
    empathy: 'Empathetic',
    discipline: 'Disciplined',
    loyalty: 'Loyal',
    ambition: 'Ambitious',
  };
  return Object.entries(traits)
    .filter(([_, value]) => (value as number) > 5)
    .map(([key]) => names[key] || key);
}

// ── Helper: الصفات المشتركة ───────────────────────────────
function getCommon(a: StoredResult, b: StoredResult): string[] {
  const aTraits = traitsToArray(a.character.traits);
  const bTraits = traitsToArray(b.character.traits);
  return aTraits.filter(t => bTraits.includes(t));
}

// ── Helper: الصفات المختلفة ───────────────────────────────
function getDivergent(a: StoredResult, b: StoredResult) {
  const aTraits = traitsToArray(a.character.traits);
  const bTraits = traitsToArray(b.character.traits);
  return {
    a: aTraits.filter(t => !bTraits.includes(t)),
    b: bTraits.filter(t => !aTraits.includes(t)),
  };
}

// ── Helper: لون الـ category ──────────────────────────────
function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    anime: '#FF3366',
    series: '#9C27B0',
    movies: '#00D4FF',
    books: '#CDA45E',
    games: '#FF6B35',
  };
  return colors[category] || '#9333EA';
}

// ── Character Selector ─────────────────────────────────────
function CharSelector({
  selected,
  onSelect,
  exclude,
  side,
  results,
}: {
  selected: StoredResult | null;
  onSelect: (r: StoredResult) => void;
  exclude: string | null;
  side: 'left' | 'right';
  results: StoredResult[];
}) {
  const [open, setOpen] = useState(false);
  const available = results.filter(r => r.id !== exclude);

  const color = selected ? getCategoryColor(selected.category) : '#9333EA';

  return (
    <div className="relative flex-1">
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-4 px-5 rounded-2xl text-left transition-all duration-300"
        style={{
          background: selected ? `${color}10` : 'rgba(255,255,255,0.03)',
          border: `1px solid ${selected ? color + '30' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: selected ? `0 0 30px ${color}15` : 'none',
        }}
      >
        {selected ? (
          <div>
            <p className="font-black text-white text-lg">{selected.character.name}</p>
            <p className="text-xs mt-0.5" style={{ color }}>
              {selected.character.archetype}
            </p>
          </div>
        ) : (
          <p className="text-white/30 text-sm">
            {side === 'left' ? '← Select character' : 'Select character →'}
          </p>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 left-0 right-0 z-20 rounded-2xl overflow-hidden max-h-80 overflow-y-auto"
            style={{
              background: 'rgba(8,8,20,0.97)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
            }}
          >
            {available.length > 0 ? (
              available.map(r => {
                const itemColor = getCategoryColor(r.category);
                return (
                  <button
                    key={r.id}
                    onClick={() => {
                      onSelect(r);
                      setOpen(false);
                    }}
                    className="w-full px-5 py-3.5 flex items-center gap-3 text-left transition-all duration-200"
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.background = `${itemColor}10`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: itemColor, boxShadow: `0 0 6px ${itemColor}` }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">
                        {r.character.name}
                      </p>
                      <p className="text-[10px] truncate" style={{ color: itemColor }}>
                        {r.character.archetype}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-white/25">{r.category}</span>
                      <span className="text-xs font-bold" style={{ color: itemColor }}>
                        {r.score}%
                      </span>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="px-5 py-8 text-center">
                <p className="text-white/25 text-sm">No results available</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Trait Tag ──────────────────────────────────────────────
function TraitTag({
  label,
  color,
  type,
}: {
  label: string;
  color: string;
  type: 'common' | 'a' | 'b';
}) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200 }}
      className="inline-block px-3 py-1.5 rounded-full text-xs font-medium"
      style={{
        background: type === 'common' ? 'rgba(255,255,255,0.06)' : `${color}12`,
        border: `1px solid ${type === 'common' ? 'rgba(255,255,255,0.12)' : color + '30'}`,
        color: type === 'common' ? 'rgba(255,255,255,0.7)' : color,
      }}
    >
      {label}
    </motion.span>
  );
}

// ── Compare Page ────────────────────────────────────────────
export function ComparePage() {
  const { user } = useAuth();
  const [charA, setCharA] = useState<StoredResult | null>(null);
  const [charB, setCharB] = useState<StoredResult | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [results, setResults] = useState<StoredResult[]>([]);

  useEffect(() => {
    if (!user) return;
    getStoredResults(user.id).then((data) => {
      setResults(data);
    });
  }, [user]);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const common = charA && charB ? getCommon(charA, charB) : [];
  const divergent = charA && charB ? getDivergent(charA, charB) : { a: [], b: [] };
  const canCompare = charA && charB;

  const colorA = charA ? getCategoryColor(charA.category) : '#9333EA';
  const colorB = charB ? getCategoryColor(charB.category) : '#EC4899';

  return (
    <AppShell>
      <div className="relative min-h-screen overflow-hidden">
        {/* Background */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse at 25% 50%, ${colorA}08 0%, transparent 50%),
              radial-gradient(ellipse at 75% 50%, ${colorB}08 0%, transparent 50%)
            `,
            transition: 'background 0.8s ease',
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-5 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-12"
          >
            <div className="text-5xl mb-4">⚖️</div>
            <h1
              className="text-4xl md:text-5xl font-black mb-3"
              style={{
                background: 'linear-gradient(135deg, #fff 30%, #9333ea 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Identity Clash
            </h1>
            <p className="text-white/35 text-sm tracking-widest uppercase">
              Compare two characters — find yourself in the gap
            </p>
          </motion.div>

          {/* Selectors + VS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mb-10"
          >
            <CharSelector
              selected={charA}
              onSelect={setCharA}
              exclude={charB?.id ?? null}
              side="left"
              results={results}
            />

            {/* VS badge */}
            <div className="shrink-0 flex flex-col items-center gap-1">
              <motion.div
                animate={
                  canCompare
                    ? {
                        scale: [1, 1.15, 1],
                        rotate: [0, 5, -5, 0],
                      }
                    : {}
                }
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-12 h-12 rounded-full flex items-center justify-center font-black text-sm"
                style={{
                  background: canCompare
                    ? 'linear-gradient(135deg, rgba(147,51,234,0.3), rgba(236,72,153,0.3))'
                    : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${
                    canCompare ? 'rgba(147,51,234,0.4)' : 'rgba(255,255,255,0.08)'
                  }`,
                  color: canCompare ? '#fff' : 'rgba(255,255,255,0.2)',
                  boxShadow: canCompare ? '0 0 20px rgba(147,51,234,0.3)' : 'none',
                }}
              >
                VS
              </motion.div>
            </div>

            <CharSelector
              selected={charB}
              onSelect={setCharB}
              exclude={charA?.id ?? null}
              side="right"
              results={results}
            />
          </motion.div>

          {/* Comparison results */}
          <AnimatePresence mode="wait">
            {canCompare ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="space-y-6"
              >
                {/* Score bars */}
                <div
                  className="rounded-2xl p-6 overflow-hidden"
                  style={{
                    background: 'rgba(8,8,18,0.8)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    backdropFilter: 'blur(16px)',
                  }}
                >
                  <h3 className="text-xs text-white/35 tracking-widest uppercase mb-5">
                    Match Scores
                  </h3>
                  <div className="space-y-4">
                    {[charA, charB].map(c => {
                      const color = getCategoryColor(c!.category);
                      return (
                        <div key={c!.id}>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-bold text-white">
                              {c!.character.name}
                            </span>
                            <span className="text-sm font-black" style={{ color }}>
                              {c!.score}%
                            </span>
                          </div>
                          <div
                            className="h-2 rounded-full overflow-hidden"
                            style={{ background: 'rgba(255,255,255,0.06)' }}
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${c!.score}%` }}
                              transition={{ duration: 1, ease: 'easeOut' }}
                              className="h-full rounded-full"
                              style={{
                                background: `linear-gradient(90deg, ${color}90, ${color})`,
                                boxShadow: `0 0 10px ${color}50`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Common traits */}
                {common.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl p-6"
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 rounded-full bg-white/40" />
                      <h3 className="text-xs text-white/40 tracking-widest uppercase">
                        Shared Soul — {common.length} common traits
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {common.map(t => (
                        <TraitTag key={t} label={t} color="#fff" type="common" />
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Divergent traits */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {[
                    { result: charA!, traits: divergent.a },
                    { result: charB!, traits: divergent.b },
                  ].map(({ result, traits }) => {
                    const color = getCategoryColor(result.category);
                    return (
                      <div
                        key={result.id}
                        className="rounded-2xl p-5"
                        style={{
                          background: `${color}07`,
                          border: `1px solid ${color}20`,
                        }}
                      >
                        <div className="flex items-center gap-2 mb-4">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{
                              background: color,
                              boxShadow: `0 0 6px ${color}`,
                            }}
                          />
                          <h3
                            className="text-xs font-bold tracking-widest uppercase"
                            style={{ color }}
                          >
                            {result.character.name} — Unique
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {traits.length > 0 ? (
                            traits.map(t => (
                              <TraitTag key={t} label={t} color={color} type="a" />
                            ))
                          ) : (
                            <span className="text-xs text-white/20">No unique traits</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </motion.div>

                {/* Synthesis */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="rounded-2xl p-6 text-center"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(147,51,234,0.06), rgba(236,72,153,0.04))',
                    border: '1px solid rgba(147,51,234,0.12)',
                  }}
                >
                  <p className="text-white/25 text-[11px] tracking-widest uppercase mb-2">
                    Mirror Synthesis
                  </p>
                  <p className="text-white/65 text-sm leading-relaxed max-w-xl mx-auto">
                    You share{' '}
                    <span className="text-white font-bold">{common.length} core qualities</span>{' '}
                    with both{' '}
                    <span style={{ color: colorA }}>{charA!.character.name}</span> and{' '}
                    <span style={{ color: colorB }}>{charB!.character.name}</span> — yet each
                    diverges into their own shadow. The space between them may be where you
                    truly live.
                  </p>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <motion.div
                  className="text-6xl mb-5 inline-block"
                  animate={{ y: [0, -10, 0], opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  ⚖️
                </motion.div>
                <p className="text-white/25 text-sm">
                  Select two characters to reveal the hidden connections
                </p>
                {!user && (
                  <p className="text-white/15 text-xs mt-3">
                    Sign in to compare your own results
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppShell>
  );
}