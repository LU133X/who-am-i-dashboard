import { Link, useParams, useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AvatarUpload } from '../components/AvatarUpload';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getStoredResults } from '../services/storage';
import { getProfileByUserId, getUserAverageTraits, type PublicProfile } from '../services/profiles';
import { sendConnectionRequest, getConnectionBetween, type SoulConnection } from '../services/connections';
import { calculateSoulMatch } from '../services/matching';
import type { StoredResult } from '../types/domain';

// ── Category colors ─────────────────────────────────────────
const categoryColors: Record<string, { primary: string; glow: string; bg: string }> = {
  anime: { primary: '#FF3366', glow: 'rgba(255,51,102,0.4)', bg: 'rgba(255,51,102,0.08)' },
  movies: { primary: '#00D4FF', glow: 'rgba(0,212,255,0.4)', bg: 'rgba(0,212,255,0.08)' },
  series: { primary: '#9C27B0', glow: 'rgba(156,39,176,0.4)', bg: 'rgba(156,39,176,0.08)' },
  books: { primary: '#CDA45E', glow: 'rgba(205,164,94,0.35)', bg: 'rgba(205,164,94,0.07)' },
};

// ── Skeleton ────────────────────────────────────────────────
function ProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-white/5 mx-auto" />
        <div className="h-8 w-40 rounded bg-white/5 mx-auto" />
        <div className="h-4 w-24 rounded bg-white/5 mx-auto" />
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 rounded-2xl bg-white/5" />
        ))}
      </div>
    </div>
  );
}

export function ProfilePage() {
  const { user } = useAuth();
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [results, setResults] = useState<StoredResult[]>([]);
  const [resultsLoading, setResultsLoading] = useState(true);
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [connection, setConnection] = useState<SoulConnection | null>(null);
  const [soulMatch, setSoulMatch] = useState<number | null>(null);
  const [connectingSent, setConnectingSent] = useState(false);

  // Is viewing someone else's profile?
  const isOwnProfile = !userId || userId === user?.id;
  const targetUserId = userId ?? user?.id;

  useEffect(() => {
    if (!targetUserId) {
      setResultsLoading(false);
      return;
    }
    let cancelled = false;

    async function load() {
      // Fetch profile
      const p = await getProfileByUserId(targetUserId!);
      if (!cancelled) setProfile(p);

      // Fetch results (public for quiz_results)
      const r = await getStoredResults(targetUserId!);
      if (!cancelled) {
        setResults(r);
        setResultsLoading(false);
      }

      // If viewing another user, check connection & compute match
      if (!isOwnProfile && user) {
        const conn = await getConnectionBetween(user.id, targetUserId!);
        if (!cancelled) setConnection(conn);

        const [myTraits, theirTraits] = await Promise.all([
          getUserAverageTraits(user.id),
          getUserAverageTraits(targetUserId!),
        ]);
        if (!cancelled && myTraits && theirTraits) {
          setSoulMatch(calculateSoulMatch(myTraits, theirTraits));
        }
      }
    }

    load();
    return () => { cancelled = true; };
  }, [targetUserId, user, isOwnProfile]);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  // ── Not logged in & no userId ─────────────────────────────
  if (!user && !userId) {
    return (
      <AppShell>
        <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(147,51,234,0.08) 0%, transparent 65%)' }} />
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative z-10 text-center px-6">
            <motion.div className="text-7xl mb-6 inline-block" animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} style={{ filter: 'drop-shadow(0 0 30px rgba(147,51,234,0.5))' }}>🪞</motion.div>
            <h2 className="text-3xl font-black text-white mb-3">Your Mirror Awaits</h2>
            <p className="text-white/50 text-sm max-w-xs mx-auto leading-relaxed mb-8">Sign in to unlock your identity profile.</p>
            <Link to="/auth" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-black transition-all duration-300 hover:scale-105" style={{ background: 'linear-gradient(135deg, #c9a53b, #f0cc6e)', boxShadow: '0 10px 30px rgba(201,165,59,0.3)' }}>
              Enter the Mirror →
            </Link>
          </motion.div>
        </div>
      </AppShell>
    );
  }

  const displayName = profile?.username ?? 'Explorer';
  const archetype = profile?.archetype ?? '';
  const recentResults = results.slice(0, 6);
  const avgScore = results.length > 0 ? Math.round(results.reduce((s, r) => s + r.score, 0) / results.length) : 0;

  return (
    <AppShell>
      <div className="relative min-h-screen overflow-hidden">
        <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 20% 30%, rgba(201,165,59,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(147,51,234,0.06) 0%, transparent 50%)' }} />

        <div className="relative z-10 mx-auto max-w-4xl px-5 py-12 md:py-16">
          {resultsLoading ? (
            <ProfileSkeleton />
          ) : (
            <>
              {/* Header */}
              <motion.div initial={{ opacity: 0, y: -25 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-12">
                <div className="mb-5 flex justify-center">
                  {isOwnProfile && user ? (
                    <AvatarUpload
                      userId={user.id}
                      currentUrl={profile?.avatarUrl ?? null}
                      fallbackEmoji="🪞"
                      onUploaded={(url) => setProfile((p) => p ? { ...p, avatarUrl: url } : p)}
                    />
                  ) : profile?.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={displayName}
                      className="w-24 h-24 rounded-full object-cover"
                      style={{ border: '2px solid #c9a53b', boxShadow: '0 0 24px rgba(201,165,59,0.35)' }}
                    />
                  ) : (
                    <motion.div className="text-5xl" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ filter: 'drop-shadow(0 0 30px rgba(201,165,59,0.5))' }}>🪞</motion.div>
                  )}
                </div>
                <h1 className="text-4xl md:text-5xl font-black mb-3" style={{ background: 'linear-gradient(135deg, #fff 30%, #c9a53b 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
                  {displayName}
                </h1>
                {archetype && (
                  <span className="inline-block text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1 rounded-full mb-2" style={{ background: 'rgba(201,165,59,0.1)', border: '1px solid rgba(201,165,59,0.25)', color: '#c9a53b' }}>
                    {archetype}
                  </span>
                )}
                {isOwnProfile && user && <p className="text-white/40 text-sm">{user.email}</p>}

                {/* Soul match badge (other user) */}
                {!isOwnProfile && soulMatch !== null && (
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'rgba(147,51,234,0.1)', border: '1px solid rgba(147,51,234,0.3)' }}>
                    <span className="text-sm" style={{ color: '#c084fc' }}>Soul Match:</span>
                    <span className="text-lg font-black" style={{ color: '#9333ea' }}>{soulMatch}%</span>
                  </motion.div>
                )}

                {/* Action buttons (other user) */}
                {!isOwnProfile && user && (
                  <div className="flex justify-center gap-3 mt-5">
                    {!connection ? (
                      <button
                        onClick={async () => {
                          setConnectingSent(true);
                          await sendConnectionRequest(user.id, targetUserId!);
                        }}
                        disabled={connectingSent}
                        className="px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105"
                        style={{
                          background: connectingSent ? 'rgba(255,255,255,0.05)' : 'rgba(147,51,234,0.15)',
                          border: '1px solid rgba(147,51,234,0.3)',
                          color: connectingSent ? 'rgba(255,255,255,0.3)' : '#c084fc',
                        }}
                      >
                        {connectingSent ? 'Request Sent ✓' : 'Connect ✦'}
                      </button>
                    ) : (
                      <span className="px-6 py-2.5 rounded-full text-sm font-bold" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#22c55e' }}>
                        {connection.status === 'accepted' ? 'Connected ✓' : connection.status === 'pending' ? 'Pending...' : 'Rejected'}
                      </span>
                    )}
                    <button
                      onClick={() => navigate(`/compare?with=${targetUserId}`)}
                      className="px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105"
                      style={{ background: 'rgba(201,165,59,0.1)', border: '1px solid rgba(201,165,59,0.3)', color: '#c9a53b' }}
                    >
                      Compare ⚖️
                    </button>
                  </div>
                )}

                <motion.div initial={{ scaleX: 0 }} animate={loaded ? { scaleX: 1 } : {}} transition={{ delay: 0.3, duration: 0.8 }} className="h-px w-32 mx-auto mt-5" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,165,59,0.5), transparent)' }} />
              </motion.div>

              {results.length === 0 ? (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-center py-16">
                  <div className="text-6xl mb-5">🎭</div>
                  <h3 className="text-2xl font-bold text-white/70 mb-3">
                    {isOwnProfile ? 'The Mirror is Empty' : 'No quizzes yet'}
                  </h3>
                  <p className="text-white/40 mb-8 max-w-md mx-auto">
                    {isOwnProfile ? 'Take your first quiz to discover who you truly are.' : 'This soul hasn\'t taken any quizzes yet.'}
                  </p>
                  {isOwnProfile && (
                    <Link to="/" className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105" style={{ background: 'linear-gradient(135deg, #c9a53b, #f0cc6e)', color: '#000', boxShadow: '0 10px 40px rgba(201,165,59,0.3)' }}>
                      Begin Your Story →
                    </Link>
                  )}
                </motion.div>
              ) : (
                <>
                  {/* Stats */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3, duration: 0.6 }} className="grid grid-cols-3 gap-4 mb-10">
                    {[
                      { label: 'Quizzes', value: results.length },
                      { label: 'Avg Score', value: `${avgScore}%` },
                      { label: 'Archetype', value: archetype ? archetype.split(' ').pop() : 'Explorer' },
                    ].map((stat, i) => (
                      <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.5 }} animate={loaded ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.5 + i * 0.1, duration: 0.4, type: 'spring' }} className="text-center py-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <p className="text-2xl md:text-3xl font-black mb-1" style={{ color: '#c9a53b' }}>{stat.value}</p>
                        <p className="text-[11px] text-white/30 tracking-widest uppercase">{stat.label}</p>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Recent Results */}
                  <motion.section initial={{ opacity: 0, y: 30 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6, duration: 0.6 }} className="mb-10">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="text-xl">🎭</span>
                      <h2 className="text-lg font-bold text-white/90">
                        {isOwnProfile ? 'Recent Characters' : `${displayName}'s Characters`}
                      </h2>
                      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.08), transparent)' }} />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {recentResults.map((result, index) => {
                        const cat = categoryColors[result.category] ?? categoryColors.anime;
                        return (
                          <motion.div key={result.id} initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }} className="relative overflow-hidden rounded-2xl p-5" style={{ background: 'rgba(8,8,16,0.7)', border: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(16px)' }}>
                            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${cat.primary}, transparent)` }} />
                            <p className="font-bold text-white text-sm mb-2 truncate">{result.character.name}</p>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: cat.bg, color: cat.primary }}>{result.category}</span>
                              <span className="text-sm font-black" style={{ color: cat.primary }}>{result.score}%</span>
                            </div>
                            <p className="text-[11px] text-white/30">{new Date(result.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.section>

                  {/* CTA */}
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.7 }} className="text-center mt-12">
                    <Link to={isOwnProfile ? '/' : '/explore'} className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105" style={{ background: 'rgba(201,165,59,0.1)', border: '1px solid rgba(201,165,59,0.3)', color: '#c9a53b' }}>
                      {isOwnProfile ? 'Take Another Quiz →' : '← Back to Explore'}
                    </Link>
                  </motion.div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </AppShell>
  );
}
