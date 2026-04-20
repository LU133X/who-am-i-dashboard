import { useState, useEffect, useMemo } from 'react';
import { AppShell } from '../components/AppShell';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { getAllProfiles, getUserAverageTraits, type PublicProfile } from '../services/profiles';
import { calculateSoulMatch } from '../services/matching';
import { sendConnectionRequest } from '../services/connections';
import type { TraitScores } from '../types/domain';

// ── Skeleton loader ─────────────────────────────────────────
function SoulCardSkeleton() {
  return (
    <div
      className="rounded-2xl p-6 animate-pulse"
      style={{ background: 'rgba(8,8,18,0.7)', border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-white/5" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-24 rounded bg-white/5" />
          <div className="h-3 w-16 rounded bg-white/5" />
        </div>
      </div>
      <div className="h-5 w-20 rounded-full bg-white/5 mb-3" />
      <div className="h-3 w-full rounded bg-white/5" />
    </div>
  );
}

// ── Archetype emoji map ─────────────────────────────────────
function getArchetypeEmoji(archetype: string): string {
  const map: Record<string, string> = {
    rebel: '🌑', sage: '🌙', explorer: '✨', hero: '🔥',
    lover: '🌸', creator: '🔮', thinker: '👁️', protector: '⚔️',
    leader: '👑', caregiver: '💚',
  };
  return map[archetype.toLowerCase().replace('the ', '')] ?? '🎭';
}

// ── Main page ───────────────────────────────────────────────
export function ExplorePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [myTraits, setMyTraits] = useState<TraitScores | null>(null);
  const [userTraitsMap, setUserTraitsMap] = useState<Map<string, TraitScores>>(new Map());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState<string | null>(null);

  // Fetch all profiles + my traits
  useEffect(() => {
    let cancelled = false;

    async function load() {
      const allProfiles = await getAllProfiles();
      if (cancelled) return;

      // Exclude current user
      const others = user ? allProfiles.filter((p) => p.userId !== user.id) : allProfiles;
      setProfiles(others);

      // Fetch current user's average traits for matching
      if (user) {
        const traits = await getUserAverageTraits(user.id);
        if (!cancelled && traits) setMyTraits(traits);
      }

      // Fetch traits for all other users (batched)
      const traitsMap = new Map<string, TraitScores>();
      await Promise.all(
        others.map(async (p) => {
          const t = await getUserAverageTraits(p.userId);
          if (t) traitsMap.set(p.userId, t);
        })
      );
      if (!cancelled) setUserTraitsMap(traitsMap);
      if (!cancelled) setLoading(false);
    }

    load();
    return () => { cancelled = true; };
  }, [user]);

  // Compute match scores
  const profilesWithMatch = useMemo(() => {
    return profiles.map((p) => {
      const theirTraits = userTraitsMap.get(p.userId);
      const match = myTraits && theirTraits
        ? calculateSoulMatch(myTraits, theirTraits)
        : p.matchPercentage;
      return { ...p, soulMatch: match };
    }).sort((a, b) => b.soulMatch - a.soulMatch);
  }, [profiles, myTraits, userTraitsMap]);

  // Extract unique archetypes
  const archetypes = useMemo(() => {
    const set = new Set(profiles.map((p) => p.archetype).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [profiles]);

  // Filter
  const filtered = useMemo(() => {
    return profilesWithMatch.filter((p) => {
      const matchesSearch = p.username.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesArchetype = !selectedArchetype || selectedArchetype === 'All' || p.archetype === selectedArchetype;
      return matchesSearch && matchesArchetype;
    });
  }, [profilesWithMatch, searchQuery, selectedArchetype]);

  // ── Not logged in ─────────────────────────────────────────
  if (!user) {
    return (
      <AppShell>
        <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(147,51,234,0.08) 0%, transparent 65%)' }}
          />
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative z-10 text-center px-6">
            <motion.div className="text-7xl mb-6 inline-block" animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} style={{ filter: 'drop-shadow(0 0 30px rgba(147,51,234,0.5))' }}>
              🔍
            </motion.div>
            <h2 className="text-3xl font-black text-white mb-3">Discovery Awaits</h2>
            <p className="text-white/50 text-sm max-w-xs mx-auto leading-relaxed mb-8">Sign in to explore souls like you.</p>
            <Link to="/auth" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-black transition-all duration-300 hover:scale-105" style={{ background: 'linear-gradient(135deg, #c9a53b, #f0cc6e)', boxShadow: '0 10px 30px rgba(201,165,59,0.3)' }}>
              Sign In to Explore →
            </Link>
          </motion.div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="relative min-h-screen overflow-hidden">
        <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 25% 25%, rgba(147,51,234,0.08) 0%, transparent 50%), radial-gradient(ellipse at 75% 75%, rgba(236,72,153,0.06) 0%, transparent 50%)' }} />

        <div className="relative z-10 mx-auto max-w-6xl px-5 py-12 md:py-16">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center mb-12">
            <motion.div className="text-5xl mb-4 inline-block" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ filter: 'drop-shadow(0 0 30px rgba(147,51,234,0.5))' }}>
              🔍
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black mb-3" style={{ background: 'linear-gradient(135deg, #fff 30%, #9333ea 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              Explore Souls
            </h1>
            <p className="text-white/40 text-sm">Discover kindred spirits across all worlds</p>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="h-px w-32 mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, rgba(147,51,234,0.5), transparent)' }} />
          </motion.div>

          {/* Search & Filters */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="mb-8 space-y-5">
            <div className="relative max-w-lg mx-auto">
              <input
                type="text"
                placeholder="Search by username..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3.5 rounded-2xl text-sm text-white placeholder-white/30 focus:outline-none transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(147,51,234,0.3)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20">🔎</span>
            </div>

            {archetypes.length > 1 && (
              <div>
                <p className="text-xs text-white/40 mb-3 text-center">Filter by Archetype</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {archetypes.map((arch) => (
                    <button
                      key={arch}
                      onClick={() => setSelectedArchetype(arch === 'All' ? null : arch)}
                      className="px-4 py-2 rounded-full text-xs font-medium transition-all duration-300"
                      style={{
                        background: selectedArchetype === arch || (!selectedArchetype && arch === 'All') ? 'rgba(147,51,234,0.15)' : 'rgba(255,255,255,0.03)',
                        border: selectedArchetype === arch || (!selectedArchetype && arch === 'All') ? '1px solid rgba(147,51,234,0.4)' : '1px solid rgba(255,255,255,0.08)',
                        color: selectedArchetype === arch || (!selectedArchetype && arch === 'All') ? '#c084fc' : 'rgba(255,255,255,0.5)',
                      }}
                    >
                      {arch}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SoulCardSkeleton key={i} />
                ))}
              </motion.div>
            ) : filtered.length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-16">
                <div className="text-6xl mb-4">🌌</div>
                <p className="text-white/50 mb-2">No souls found.</p>
                <p className="text-white/30 text-sm">Be the first to complete quizzes and build your identity!</p>
              </motion.div>
            ) : (
              <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((soul, index) => (
                  <motion.div
                    key={soul.userId}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    className="group relative overflow-hidden rounded-2xl p-6 cursor-pointer"
                    style={{ background: 'rgba(8,8,18,0.7)', border: '1px solid rgba(147,51,234,0.12)', backdropFilter: 'blur(16px)' }}
                    whileHover={{ scale: 1.03, borderColor: 'rgba(147,51,234,0.3)' }}
                    onClick={() => navigate(`/profile/${soul.userId}`)}
                  >
                    <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(147,51,234,0.5), transparent)' }} />

                    {/* Avatar & Username */}
                    <div className="flex items-center gap-3 mb-4">
                      {soul.avatarUrl ? (
                        <img
                          src={soul.avatarUrl}
                          alt={soul.username}
                          className="w-10 h-10 rounded-full object-cover"
                          style={{ border: '1px solid rgba(201,165,59,0.4)' }}
                        />
                      ) : (
                        <div className="text-4xl">{getArchetypeEmoji(soul.archetype)}</div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-white truncate">{soul.username}</p>
                        <p className="text-xs text-white/30">{soul.worldsExplored} worlds explored</p>
                      </div>
                      <div className="text-sm font-black" style={{ color: '#9333ea' }}>
                        {soul.soulMatch}%
                      </div>
                    </div>

                    {/* Archetype */}
                    {soul.archetype && (
                      <span
                        className="inline-block text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 rounded-full mb-3"
                        style={{ background: 'rgba(201,165,59,0.1)', border: '1px solid rgba(201,165,59,0.25)', color: '#c9a53b' }}
                      >
                        {soul.archetype}
                      </span>
                    )}

                    {/* Last world */}
                    {soul.lastWorld && (
                      <div className="flex gap-1.5">
                        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(147,51,234,0.08)', color: '#c084fc', border: '1px solid rgba(147,51,234,0.15)' }}>
                          {soul.lastWorld}
                        </span>
                      </div>
                    )}

                    {/* Connect button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        sendConnectionRequest(user.id, soul.userId);
                      }}
                      className="mt-3 w-full py-2 rounded-xl text-xs font-bold transition-all duration-300 hover:scale-[1.02]"
                      style={{ background: 'rgba(147,51,234,0.1)', border: '1px solid rgba(147,51,234,0.25)', color: '#c084fc' }}
                    >
                      Connect ✦
                    </button>

                    {/* Hover glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(147,51,234,0.1) 0%, transparent 70%)' }} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* CTA */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.7 }} className="text-center mt-12">
            <Link
              to="/"
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105"
              style={{ background: 'rgba(147,51,234,0.1)', border: '1px solid rgba(147,51,234,0.3)', color: '#c084fc' }}
            >
              Back to Home
            </Link>
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
}
