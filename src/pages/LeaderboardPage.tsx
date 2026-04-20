
import { AppShell } from '../components/AppShell';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { getDepthLeaderboard } from '../services/storage';
import { getAllProfiles } from '../services/profiles';

// ── Helper: لون حسب الترتيب ────────────────────────────────
function getScoreColor(rank: number): string {
  if (rank === 1) return '#FFD700'; // Gold
  if (rank === 2) return '#C0C0C0'; // Silver
  if (rank === 3) return '#CD7F32'; // Bronze
  return '#c9a53b'; // Default golden
}

const topThreeBg: Record<number, string> = {
  1: 'linear-gradient(135deg, rgba(255,215,0,0.12), rgba(255,215,0,0.04))',
  2: 'linear-gradient(135deg, rgba(192,192,192,0.1), rgba(192,192,192,0.03))',
  3: 'linear-gradient(135deg, rgba(205,127,50,0.1), rgba(205,127,50,0.03))',
};

const topThreeBadges: Record<number, string> = {
  1: '👑',
  2: '🥈',
  3: '🥉',
};

interface LeaderboardEntry {
  userId: string;
  username: string;
  avatarUrl?: string;
  depthScore: number;
  worldCount: number;
  rank: number;
}

export function LeaderboardPage() {
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      try {
        const [depthData, profiles] = await Promise.all([
          getDepthLeaderboard(),
          getAllProfiles(),
        ]);

        // Merge leaderboard with profiles to get usernames
        const merged = depthData.map((entry, index) => {
          const profile = profiles.find((p) => p.userId === entry.userId);
          return {
            userId: entry.userId,
            username: profile?.username || 'Unknown Soul',
            aavatarUrl: profile?.avatarUrl ?? undefined,
            depthScore: entry.depthScore,
            worldCount: entry.worldCount,
            rank: index + 1,
          };
        });

        setLeaderboard(merged);
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const top3 = leaderboard.slice(0, 3);

  return (
    <AppShell>
      <div className="relative min-h-screen overflow-hidden">
        {/* Background */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(201,165,59,0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 20% 80%, rgba(147,51,234,0.06) 0%, transparent 40%)
            `,
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl px-5 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <motion.div
              className="text-5xl mb-4 inline-block"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ filter: 'drop-shadow(0 0 25px rgba(201,165,59,0.6))' }}
            >
              🏆
            </motion.div>

            <h1
              className="text-4xl md:text-5xl font-black mb-3"
              style={{
                background: 'linear-gradient(135deg, #fff 30%, #c9a53b 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Hall of Mirrors
            </h1>
            <p className="text-white/35 text-sm tracking-widest uppercase">
              The most defined identities
            </p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={loaded ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="h-px w-32 mx-auto mt-6"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(201,165,59,0.5), transparent)',
              }}
            />
          </motion.div>

          {/* Loading state */}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="text-5xl mb-4"
              >
                🌀
              </motion.div>
              <p className="text-white/40 text-sm">Loading the Hall...</p>
            </motion.div>
          )}

          {/* Empty state */}
          {!loading && leaderboard.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-6 opacity-20">🪞</div>
              <p className="text-white/40 text-sm max-w-md mx-auto leading-relaxed">
                The Hall is silent. Be the first to take a quiz and claim your place.
              </p>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold mt-8 transition-all hover:scale-105"
                style={{
                  background: 'rgba(201,165,59,0.08)',
                  border: '1px solid rgba(201,165,59,0.25)',
                  color: '#c9a53b',
                }}
              >
                🌀 Take Your First Quiz
              </a>
            </motion.div>
          )}

          {/* Top 3 podium */}
          {!loading && top3.length >= 3 && (
            <div className="grid grid-cols-3 gap-3 mb-10 items-end">
              {[top3[1], top3[0], top3[2]].map((entry, idx) => {
                const heights = ['h-28', 'h-36', 'h-24'];
                const badge = topThreeBadges[entry.rank];
                const color = getScoreColor(entry.rank);

                return (
                  <motion.div
                    key={entry.rank}
                    initial={{ opacity: 0, y: 30 }}
                    animate={loaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 + idx * 0.1, duration: 0.6 }}
                    className={`relative rounded-2xl flex flex-col items-center justify-end p-4 ${heights[idx]}`}
                    style={{
                      background: topThreeBg[entry.rank],
                      border: `1px solid ${
                        entry.rank === 1
                          ? 'rgba(255,215,0,0.2)'
                          : entry.rank === 2
                          ? 'rgba(192,192,192,0.15)'
                          : 'rgba(205,127,50,0.15)'
                      }`,
                    }}
                  >
                    <div className="text-2xl mb-1">{badge}</div>
                    <p className="text-xs font-bold text-white/80 text-center truncate w-full">
                      {entry.username}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-[10px] text-white/40">
                        {entry.worldCount} worlds
                      </span>
                    </div>
                    <p className="text-lg font-black mt-1" style={{ color }}>
                      {Math.round(entry.depthScore)}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Full list */}
          {!loading && leaderboard.length > 0 && (
            <div className="space-y-2">
              {leaderboard.map((entry, index) => {
                const isHovered = hovered === entry.rank;
                const isTop3 = entry.rank <= 3;
                const color = getScoreColor(entry.rank);
                const badge = topThreeBadges[entry.rank] || null;

                return (
                  <motion.div
                    key={entry.userId}
                    initial={{ opacity: 0, x: -30 }}
                    animate={loaded ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.05 * index + 0.4, duration: 0.5 }}
                    onMouseEnter={() => setHovered(entry.rank)}
                    onMouseLeave={() => setHovered(null)}
                    className="relative flex items-center gap-4 p-4 rounded-2xl cursor-default transition-all duration-300"
                    style={{
                      background: isHovered
                        ? 'rgba(255,255,255,0.04)'
                        : isTop3
                        ? topThreeBg[entry.rank]
                        : 'rgba(255,255,255,0.015)',
                      border: `1px solid ${
                        isHovered
                          ? color + '30'
                          : isTop3
                          ? color + '20'
                          : 'rgba(255,255,255,0.05)'
                      }`,
                      boxShadow: isHovered
                        ? `0 8px 30px rgba(0,0,0,0.4), 0 0 20px ${color}15`
                        : 'none',
                      transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
                    }}
                  >
                    {/* Rank */}
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm font-black"
                      style={{
                        background: isTop3 ? `${color}15` : 'rgba(255,255,255,0.04)',
                        border: `1px solid ${
                          isTop3 ? color + '30' : 'rgba(255,255,255,0.08)'
                        }`,
                        color: isTop3 ? color : 'rgba(255,255,255,0.3)',
                      }}
                    >
                      {badge ?? entry.rank}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <p className="font-bold text-white text-sm truncate">
                          {entry.username}
                        </p>
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded shrink-0"
                          style={{
                            background: `${color}12`,
                            color: color,
                          }}
                        >
                          {entry.worldCount} worlds
                        </span>
                      </div>
                      <p className="text-xs text-white/35 mt-0.5">
                        Depth Explorer • {entry.worldCount} identities discovered
                      </p>
                    </div>

                    {/* Score */}
                    <div className="shrink-0 text-right">
                      <p
                        className="text-xl font-black"
                        style={{ color: isTop3 ? color : 'rgba(255,255,255,0.6)' }}
                      >
                        {Math.round(entry.depthScore)}
                      </p>
                      <p className="text-[10px] text-white/25">depth</p>
                    </div>

                    {/* Hover bar */}
                    {isHovered && (
                      <motion.div
                        layoutId="hover-bar"
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
                        style={{ background: color, boxShadow: `0 0 10px ${color}` }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* CTA */}
          {!loading && leaderboard.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={loaded ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="text-center mt-12"
            >
              <p className="text-white/25 text-sm mb-4">Where do you rank?</p>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all hover:scale-105"
                style={{
                  background: 'rgba(201,165,59,0.08)',
                  border: '1px solid rgba(201,165,59,0.25)',
                  color: '#c9a53b',
                }}
              >
                🌀 Take a Quiz to Compete
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
