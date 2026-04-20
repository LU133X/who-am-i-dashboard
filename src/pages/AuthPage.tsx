import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

// ============================================================
// FLOATING ORB
// ============================================================
function FloatingOrb({ x, y, size, color, delay }: {
  x: number; y: number; size: number; color: string; delay: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      animate={{
        x: [0, 30, -20, 0],
        y: [0, -25, 15, 0],
        scale: [1, 1.15, 0.9, 1],
        opacity: [0.12, 0.25, 0.12],
      }}
      transition={{ duration: 8 + delay * 2, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: `blur(${size * 0.4}px)`,
      }}
    />
  );
}

// ============================================================
// SCAN LINE EFFECT
// ============================================================
function ScanLines() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute left-0 right-0 h-px"
          animate={{ top: ['-2%', '102%'] }}
          transition={{
            duration: 4 + i * 0.7,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 0.9,
          }}
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(201,165,59,0.15), transparent)',
          }}
        />
      ))}
    </div>
  );
}

// ============================================================
// INPUT FIELD
// ============================================================
function CinematicInput({
  type,
  placeholder,
  value,
  onChange,
  revealed,
  delay,
}: {
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  revealed: boolean;
  delay: number;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
      animate={revealed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ delay, duration: 0.6, ease: 'easeOut' }}
      className="relative"
    >
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required
        className="w-full rounded-xl px-5 py-4 text-sm text-white placeholder-white/25 focus:outline-none transition-all duration-300"
        style={{
          background: focused ? 'rgba(15,15,30,0.9)' : 'rgba(10,10,20,0.7)',
          border: `1px solid ${focused ? 'rgba(201,165,59,0.5)' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: focused
            ? '0 0 0 3px rgba(201,165,59,0.08), 0 10px 30px rgba(0,0,0,0.4)'
            : '0 4px 20px rgba(0,0,0,0.3)',
        }}
      />
      {/* Focus glow line */}
      <motion.div
        className="absolute bottom-0 left-4 right-4 h-[1px] rounded-full"
        animate={{
          scaleX: focused ? 1 : 0,
          opacity: focused ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: 'linear-gradient(90deg, transparent, #c9a53b, transparent)',
          boxShadow: '0 0 8px rgba(201,165,59,0.6)',
          transformOrigin: 'center',
        }}
      />
    </motion.div>
  );
}

// ============================================================
// AUTH PAGE
// ============================================================
export function AuthPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode]         = useState<'signin' | 'signup'>('signin');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [success, setSuccess]   = useState(false);
  const [isSignUpSuccess, setIsSignUpSuccess] = useState(false);

  // ✅ استدعاء useAuth داخل المكون
  const { signIn, signUp, signInWithGoogle } = useAuth();

  // Reveal sequence
  const [phase, setPhase] = useState<'dark' | 'glow' | 'form'>('dark');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('glow'), 400);
    const t2 = setTimeout(() => setPhase('form'), 1100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const revealed = phase === 'form';

  // Validation helper
  const validateInputs = (): string | null => {
    // Email validation
    // Pattern: username@domain.extension (username: 1+, domain: 2+, extension: 2+)
    const emailRegex = /^[^\s@]+@[^\s@]{2,}\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address';
    }

    // Password validation
    if (password.length < 6) {
      return 'Password must be at least 6 characters';
    }

    // Username validation (only for signup)
    if (mode === 'signup') {
      if (username.length < 2 || username.length > 24) {
        return 'Username must be 2-24 characters';
      }
      if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
        return 'Username can only contain letters, numbers, _ and -';
      }
    }

    return null;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side validation
    const validationError = validateInputs();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signin') {
        await signIn(email, password);
        setSuccess(true);
        setTimeout(() => navigate('/profile'), 1200);
      } else {
        await signUp(email, password, username);
        setSuccess(true);
        setIsSignUpSuccess(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithGoogle();
      setSuccess(true);
      setTimeout(() => navigate('/profile'), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell hideFooter>
      <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden">

        {/* ═══ CINEMATIC BACKGROUND ════════════════════════════ */}
        {/* Deep void */}
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, #0a0a18 0%, #06070b 100%)' }}
        />

        {/* Floating orbs */}
        <FloatingOrb x={10}  y={15}  size={300} color="rgba(147,51,234,0.3)"  delay={0}   />
        <FloatingOrb x={75}  y={65}  size={250} color="rgba(236,72,153,0.2)"  delay={2.5} />
        <FloatingOrb x={55}  y={10}  size={200} color="rgba(201,165,59,0.15)" delay={1.2} />
        <FloatingOrb x={20}  y={75}  size={180} color="rgba(0,212,255,0.12)"  delay={3.8} />
        <FloatingOrb x={85}  y={20}  size={220} color="rgba(147,51,234,0.2)"  delay={1.8} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
          }}
        />

        {/* Center glow */}
        <motion.div
          className="absolute pointer-events-none"
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '600px',
            height: '600px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(147,51,234,0.15) 0%, transparent 65%)',
            filter: 'blur(40px)',
          }}
        />

        {/* Scan lines */}
        <ScanLines />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.7) 100%)',
          }}
        />

        {/* ═══ CONTENT ══════════════════════════════════════════ */}
        <div className="relative z-10 w-full max-w-md px-5 py-10">

          {/* ── Mirror Header ── */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center mb-10"
          >
            {/* The mirror */}
            <motion.div
              className="text-6xl mb-5 inline-block"
              animate={revealed ? {
                y: [0, -12, 0],
                filter: [
                  'drop-shadow(0 0 20px rgba(147,51,234,0.4))',
                  'drop-shadow(0 0 50px rgba(147,51,234,0.8))',
                  'drop-shadow(0 0 20px rgba(147,51,234,0.4))',
                ],
              } : {}}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              🪞
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={revealed ? { scaleX: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="h-px w-20 mx-auto mb-4"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(201,165,59,0.6), transparent)',
                boxShadow: '0 0 8px rgba(201,165,59,0.3)',
              }}
            />

            <AnimatePresence mode="wait">
              <motion.h1
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-3xl font-black text-white mb-2"
              >
                {mode === 'signin' ? 'Enter the Mirror' : 'Create Your Reflection'}
              </motion.h1>
            </AnimatePresence>

            <p className="text-white/35 text-sm max-w-xs mx-auto leading-relaxed">
              {mode === 'signin'
                ? 'Your identity history awaits on the other side.'
                : 'Begin your journey of self-discovery.'}
            </p>
          </motion.div>

          {/* ── Form Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={revealed ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.2, 0.9, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl p-7"
            style={{
              background: 'rgba(8,8,20,0.85)',
              border: '1px solid rgba(255,255,255,0.07)',
              backdropFilter: 'blur(24px)',
              boxShadow: '0 30px 80px -20px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.03)',
            }}
          >
            {/* Card top glow */}
            <div
              className="absolute top-0 left-0 right-0 h-[1px]"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(147,51,234,0.5), rgba(201,165,59,0.3), transparent)',
              }}
            />

            {/* Corner accent */}
            <div
              className="absolute top-0 right-0 w-24 h-24 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at top right, rgba(147,51,234,0.08) 0%, transparent 70%)',
              }}
            />

            {/* Success overlay */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-2xl px-6"
                  style={{ background: 'rgba(8,8,20,0.96)' }}
                >
                  {isSignUpSuccess ? (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                        className="text-5xl mb-4"
                      >
                        📧
                      </motion.div>
                      <p className="text-white font-bold text-lg mb-2">Check Your Email</p>
                      <p className="text-white/50 text-sm text-center mb-6 max-w-xs leading-relaxed">
                        We've sent a confirmation link to <span className="text-white/70 font-medium">{email}</span>. Please verify your account to continue.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/auth')}
                        className="py-3 px-6 rounded-xl font-bold text-sm transition-all duration-300"
                        style={{
                          background: 'linear-gradient(135deg, rgba(201,165,59,0.9), rgba(240,204,110,0.9))',
                          color: '#000',
                          boxShadow: '0 8px 30px rgba(201,165,59,0.25)',
                        }}
                        aria-label="Return to sign in page after email confirmation"
                      >
                        I've confirmed my email
                      </motion.button>
                    </>
                  ) : (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                        className="text-5xl mb-4"
                      >
                        ✨
                      </motion.div>
                      <p className="text-white font-bold text-lg mb-1">Identity Confirmed</p>
                      <p className="text-white/40 text-sm">Opening your mirror...</p>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={submit} className="space-y-4 relative z-10">
              {mode === 'signup' && (
                <CinematicInput
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={setUsername}
                  revealed={revealed}
                  delay={0.05}
                />
              )}
              <CinematicInput
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={setEmail}
                revealed={revealed}
                delay={mode === 'signup' ? 0.1 : 0.1}
              />
              <CinematicInput
                type="password"
                placeholder="Passphrase"
                value={password}
                onChange={setPassword}
                revealed={revealed}
                delay={mode === 'signup' ? 0.15 : 0.2}
              />

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-xs text-center py-2 px-4 rounded-lg"
                    style={{
                      color: '#f87171',
                      background: 'rgba(239,68,68,0.08)',
                      border: '1px solid rgba(239,68,68,0.15)',
                    }}
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Submit */}
              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={revealed ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35, duration: 0.5 }}
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 relative overflow-hidden disabled:opacity-60"
                style={{
                  background: loading
                    ? 'rgba(201,165,59,0.3)'
                    : 'linear-gradient(135deg, rgba(201,165,59,0.9), rgba(240,204,110,0.9))',
                  color: '#000',
                  boxShadow: loading ? 'none' : '0 8px 30px rgba(201,165,59,0.25)',
                }}
                aria-label={mode === 'signin' ? 'Sign in to your account' : 'Create new account'}
              >
                {/* Shimmer */}
                {!loading && (
                  <span
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)',
                      animation: 'shimmer 2.5s linear infinite',
                      backgroundSize: '200% auto',
                    }}
                  />
                )}
                <span className="relative z-10">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="inline-block"
                      >
                        🌀
                      </motion.span>
                      Entering the mirror...
                    </span>
                  ) : mode === 'signin' ? (
                    'Enter the Mirror →'
                  ) : (
                    'Create My Reflection →'
                  )}
                </span>
              </motion.button>

              {/* Mode toggle */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={revealed ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
                type="button"
                onClick={() => { setMode(m => m === 'signin' ? 'signup' : 'signin'); setError(null); }}
                className="w-full py-3 rounded-xl text-sm text-white/40 hover:text-white/70 transition-colors"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
                aria-label={mode === 'signin' ? 'Switch to sign up' : 'Switch to sign in'}
              >
                {mode === 'signin'
                  ? "No reflection yet? Create one"
                  : "Already exist? Step through"}
              </motion.button>

              {/* Divider */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={revealed ? { opacity: 1 } : {}}
                transition={{ delay: 0.55 }}
                className="relative flex items-center gap-3 py-1"
              >
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
                <span className="text-[11px] text-white/20 tracking-widest">OR</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
              </motion.div>

              {/* Google */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={revealed ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                type="button"
                onClick={handleGoogle}
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl text-sm font-medium flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-50"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.7)',
                }}
                aria-label="Sign in with Google"
              >
                {/* Google G icon */}
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </motion.button>
            </form>
          </motion.div>

          {/* Bottom note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center text-[11px] text-white/20 mt-6 max-w-xs mx-auto leading-relaxed"
          >
            Your identity is securely stored and will be visible to other souls.{' '}
            <Link to="/" className="text-white/35 hover:text-white/60 transition-colors underline underline-offset-2">
              Continue without signing in
            </Link>
          </motion.p>
        </div>

        {/* Styles */}
        <style>{`
          @keyframes shimmer {
            0%   { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
        `}</style>
      </div>
    </AppShell>
  );
}