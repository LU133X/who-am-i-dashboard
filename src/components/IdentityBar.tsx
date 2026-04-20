import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { UserIdentity } from '../hooks/useIdentity';
import { useAuth } from '../contexts/AuthContext';
import { getProfileByUserId } from '../services/profiles';

interface IdentityBarProps {
  identity: UserIdentity;
}

/**
 * Subtle, pill-shaped identity indicator.
 * Designed to live unobtrusively in a corner of the screen.
 */
export function IdentityBar({ identity }: IdentityBarProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    getProfileByUserId(user.id).then((p) => {
      if (!cancelled) setAvatarUrl(p?.avatarUrl ?? null);
    });
    return () => { cancelled = true; };
  }, [user]);

  return (
    <motion.button
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 0.85, y: 0 }}
      whileHover={{ opacity: 1, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.4 }}
      onClick={() => navigate('/profile')}
      className="flex items-center gap-2.5 px-3 py-1.5 rounded-full backdrop-blur-xl text-xs font-medium"
      style={{
        background: 'rgba(10, 10, 22, 0.55)',
        border: `1px solid ${identity.color}30`,
        color: 'rgba(255,255,255,0.85)',
      }}
      aria-label="View your profile"
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt=""
          className="w-6 h-6 rounded-full object-cover"
          style={{ border: `1px solid ${identity.color}50` }}
        />
      ) : (
        <span
          className="w-6 h-6 rounded-full flex items-center justify-center text-[11px]"
          style={{ background: `${identity.color}25`, border: `1px solid ${identity.color}40` }}
        >
          🌀
        </span>
      )}
      <span className="hidden sm:inline" style={{ color: identity.color }}>
        {identity.archetype}
      </span>
      <span className="text-white/50">·</span>
      <span className="text-white/70">{identity.matchPercentage}%</span>
    </motion.button>
  );
}
