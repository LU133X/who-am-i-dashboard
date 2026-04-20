import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import {
  getPendingRequests,
  acceptConnection,
  rejectConnection,
  type SoulConnection,
} from '../services/connections';
import { getProfileByUserId, type PublicProfile } from '../services/profiles';

interface PendingWithProfile extends SoulConnection {
  senderProfile: PublicProfile | null;
}

export function NotificationsDropdown() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<PendingWithProfile[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;

    async function load() {
      setLoading(true);
      const requests = await getPendingRequests(user!.id);
      const withProfiles = await Promise.all(
        requests.map(async (r) => {
          const senderProfile = await getProfileByUserId(r.senderId);
          return { ...r, senderProfile };
        })
      );
      if (!cancelled) {
        setPending(withProfiles);
        setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [user]);

  if (!user) return null;

  const count = pending.length;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative text-white/50 hover:text-white transition-colors p-1"
      >
        <span className="text-lg">🔔</span>
        {count > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black text-black"
            style={{ background: '#c9a53b' }}
          >
            {count}
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-72 z-50 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(8,8,20,0.97)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
            }}
          >
            <div className="px-4 py-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <p className="text-xs font-bold text-white/60 tracking-widest uppercase">
                Connection Requests
              </p>
            </div>

            <div className="max-h-64 overflow-y-auto">
              {loading ? (
                <div className="px-4 py-6 text-center">
                  <div className="animate-pulse text-white/20 text-sm">Loading...</div>
                </div>
              ) : pending.length === 0 ? (
                <div className="px-4 py-6 text-center">
                  <div className="text-2xl mb-2">✨</div>
                  <p className="text-white/30 text-xs">No pending requests</p>
                </div>
              ) : (
                pending.map((req) => (
                  <div
                    key={req.id}
                    className="px-4 py-3 flex items-center gap-3"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">
                        {req.senderProfile?.username ?? 'Unknown Soul'}
                      </p>
                      <p className="text-[10px] text-white/30">
                        {req.senderProfile?.archetype ?? 'Explorer'}
                      </p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={async () => {
                          await acceptConnection(req.id);
                          setPending((prev) => prev.filter((p) => p.id !== req.id));
                        }}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all hover:scale-105"
                        style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.3)' }}
                      >
                        ✓
                      </button>
                      <button
                        onClick={async () => {
                          await rejectConnection(req.id);
                          setPending((prev) => prev.filter((p) => p.id !== req.id));
                        }}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all hover:scale-105"
                        style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
