import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { IdentityBar } from '../components/IdentityBar';
import { useIdentity } from '../hooks/useIdentity';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { portalCards, themeConfig } from '../data/works';

const DEMO_SOULS = [
  {
    id: '1',
    username: 'ShadowSeeker',
    similarity: 94,
    dominantArchetype: 'The Rebel',
    avatar: '🌑',
  },
  {
    id: '2',
    username: 'MoonlitDreamer',
    similarity: 89,
    dominantArchetype: 'The Sage',
    avatar: '🌙',
  },
  {
    id: '3',
    username: 'CosmicWanderer',
    similarity: 83,
    dominantArchetype: 'The Explorer',
    avatar: '✨',
  },
];

const portalDescriptions: Record<string, string> = {
  anime: 'Step into a world of heroes and emotions. Discover which character mirrors your soul.',
  movies: 'Explore cinematic choices that reveal your true nature and hidden strengths.',
  series: 'Navigate complex narratives and see how your identity unfolds through stories.',
  books: 'Journey through imagination and meaning. Find yourself in timeless tales.',
};

const generateParticles = () =>
  Array.from({ length: 30 }).map(() => ({
    size: Math.random() * 3 + 1,
    colorIndex: Math.floor(Math.random() * 5),
    left: Math.random() * 100,
    bottom: -5,
    duration: Math.random() * 12 + 8,
    delay: Math.random() * 8,
    glow: Math.random() * 8 + 3,
  }));

const PARTICLE_COLORS = [
  '255, 51, 102',
  '0, 212, 255',
  '156, 39, 176',
  '205, 164, 94',
  '255, 255, 255',
];

const PORTAL_STATE: Record<string, 'completed' | 'in-progress' | 'available'> = {
  anime: 'completed',
  movies: 'in-progress',
  series: 'available',
  books: 'available',
};

export default function HomePage() {
  const navigate = useNavigate();
  const { identity } = useIdentity();
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [loaded, setLoaded] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [hoveredPortal, setHoveredPortal] = useState<string | null>(null);
  const [selectedPortal, setSelectedPortal] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameIdRef = useRef<number>(0);
  const portalsRef = useRef<HTMLDivElement>(null);

  const particles = useMemo(() => generateParticles(), []);
  const activePortal = hoveredPortal || selectedPortal;

  useEffect(() => {
    const visited = sessionStorage.getItem('whoami_visited');
    if (visited) {
      setShowIntro(false);
      setLoaded(true);
    } else {
      const timer = setTimeout(() => {
        setShowIntro(false);
        setLoaded(true);
        sessionStorage.setItem('whoami_visited', 'true');
      }, 2800);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = requestAnimationFrame(() => {
        setMousePos({
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        });
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current);
    };
  }, []);

  const getAmbientColor = useCallback(() => {
    switch (activePortal) {
      case 'anime':
        return 'rgba(255, 51, 102, 0.18)';
      case 'movies':
        return 'rgba(0, 212, 255, 0.18)';
      case 'series':
        return 'rgba(156, 39, 176, 0.18)';
      case 'books':
        return 'rgba(205, 164, 94, 0.15)';
      default:
        return 'rgba(147, 51, 234, 0.1)';
    }
  }, [activePortal]);

  const handlePortalClick = useCallback(
    (id: string) => {
      setSelectedPortal(id);
      setTimeout(() => {
        navigate(`/portal/${id}`);
      }, 550);
    },
    [navigate]
  );

  const scrollToPortals = useCallback(() => {
    portalsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  const getPortalStateBadge = (portalId: string) => {
    const state = PORTAL_STATE[portalId];
    if (!identity || state === 'available') return null;

    const badges = {
      completed: { text: '✓ Completed', color: '#10b981' },
      'in-progress': { text: '◐ In Progress', color: '#f59e0b' },
    };

    const badge = badges[state as keyof typeof badges];
    if (!badge) return null;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider backdrop-blur-sm"
        style={{
          background: `${badge.color}25`,
          border: `1px solid ${badge.color}50`,
          color: badge.color,
          boxShadow: `0 0 20px ${badge.color}20`,
        }}
      >
        {badge.text}
      </motion.div>
    );
  };

  return (
    <AppShell hideFooter transparentHeader>
      {identity && (
        <div className="fixed top-20 right-4 z-40 hidden md:block">
          <IdentityBar identity={identity} />
        </div>
      )}

      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
        className="min-h-screen relative overflow-hidden"
      >
        <AnimatePresence>
          {showIntro && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center"
              style={{ background: '#000' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.3, 0.15] }}
                transition={{ duration: 2, ease: 'easeOut' }}
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(147, 51, 234, 0.4) 0%, transparent 50%)',
                }}
              />

              <motion.div className="text-center relative z-10">
                <motion.div
                  className="text-8xl md:text-[10rem] mb-4 inline-block"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [0, 1.3, 1],
                    opacity: [0, 1, 1],
                    rotate: [0, 360],
                  }}
                  transition={{ duration: 1.5, ease: [0.2, 0.9, 0.3, 1] }}
                  style={{
                    filter: 'drop-shadow(0 0 60px rgba(147, 51, 234, 0.8))',
                  }}
                >
                  🌀
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="text-4xl md:text-6xl font-black"
                  style={{
                    background: 'linear-gradient(135deg, #fff, #9333ea, #ec4899)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  Who Am I
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                  className="text-white/40 text-sm mt-4"
                >
                  The journey begins...
                </motion.p>

                <motion.div className="mt-8 w-40 h-[2px] mx-auto rounded-full overflow-hidden bg-white/5">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2.2, ease: 'linear', delay: 0.5 }}
                    className="h-full rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #9333ea, #ec4899)',
                      boxShadow: '0 0 15px rgba(147, 51, 234, 0.5)',
                    }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="fixed inset-0 bg-gradient-to-b from-black via-black to-black" />
        <div className="fixed inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85 transition-opacity duration-500" />
        <div
          className="fixed inset-0 transition-all duration-500"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 38%, #000 100%)',
            opacity: activePortal ? 0.72 : 0.6,
          }}
        />

        <div
          className="fixed inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(circle at ${mousePos.x * 100}% ${
              mousePos.y * 100
            }%, ${getAmbientColor()} 0%, transparent 45%)`,
          }}
        />

        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 20%, rgba(147, 51, 234, 0.08) 0%, transparent 50%)',
            animation: 'glowPulseHome 6s ease-in-out infinite alternate',
          }}
        />

        <motion.div
          className="fixed inset-0 pointer-events-none z-[2]"
          animate={{
            opacity: activePortal ? 0.22 : 0,
          }}
          transition={{ duration: 0.4 }}
          style={{
            background:
              'radial-gradient(circle at center, transparent 18%, rgba(0,0,0,0.55) 100%)',
          }}
        />

        <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                background: `rgba(${PARTICLE_COLORS[particle.colorIndex]}, ${
                  Math.random() * 0.3 + 0.1
                })`,
                left: `${particle.left}%`,
                bottom: `${particle.bottom}%`,
                animation: `floatUp ${particle.duration}s linear infinite`,
                animationDelay: `${particle.delay}s`,
                boxShadow: `0 0 ${particle.glow}px currentColor`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-center max-w-3xl"
            >
              <motion.div
                className="text-6xl md:text-8xl mb-6 inline-block"
                animate={{ y: [0, -12, 0], rotate: [0, 3, -3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ filter: 'drop-shadow(0 0 40px rgba(147, 51, 234, 0.5))' }}
              >
                🌀
              </motion.div>

              <h1
                className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.1]"
                style={{
                  background: 'linear-gradient(135deg, #fff 20%, #9333ea 60%, #ec4899 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Who Am I
              </h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={loaded ? { scaleX: 1 } : {}}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="h-[2px] w-32 mx-auto mb-8"
                style={{
                  background: 'linear-gradient(90deg, transparent, #9333ea, transparent)',
                  boxShadow: '0 0 10px rgba(147, 51, 234, 0.3)',
                }}
              />

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="text-xl md:text-3xl text-white/95 mb-4 font-semibold tracking-tight"
              >
                Discover your true self through the worlds you love
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.7 }}
                className="text-base md:text-lg text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed"
              >
                Take a personality journey through stories that shaped you. Get your unique character match, then connect with kindred spirits who share your essence.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={loaded ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToPortals}
                className="group relative px-10 py-5 rounded-2xl font-bold text-base md:text-lg transition-all duration-300 overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #9333ea, #c084fc)',
                  boxShadow: '0 20px 40px -12px rgba(147, 51, 234, 0.5)',
                }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(135deg, #c084fc, #9333ea)',
                  }}
                />
                <motion.div
                  className="absolute inset-0"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  }}
                />
                <span className="relative z-10 flex items-center gap-3 justify-center">
                  {identity ? 'Continue Your Journey' : 'Start Your Journey'}
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </motion.button>

              <motion.p
                initial={{ opacity: 0 }}
                animate={loaded ? { opacity: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.7 }}
                className="text-white/30 text-xs mt-8 tracking-[0.22em] uppercase"
              >
                Choose your world below ↓
              </motion.p>
            </motion.div>
          </section>

          <section 
            ref={portalsRef} 
            id="portals-section"
            className="min-h-screen flex flex-col items-center justify-center px-4 py-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2
                className="text-3xl md:text-5xl font-black mb-4"
                style={{
                  background: 'linear-gradient(135deg, #fff, #c084fc)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Enter Your Universe
              </h2>
              <p className="text-white/50 text-sm md:text-base max-w-xl mx-auto">
                Every world reveals a different truth. Pick the one that calls to you.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 max-w-4xl w-full">
              {portalCards.map((portal, index) => {
                const theme = themeConfig[portal.id];
                const from = theme.gradientStart;
                const to = theme.gradientEnd;

                const isActive = activePortal === portal.id;
                const isDimmed = !!activePortal && activePortal !== portal.id;
                const isSelected = selectedPortal === portal.id;

                return (
                  <motion.button
                    key={portal.id}
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    animate={{
                      opacity: isDimmed ? 0.42 : 1,
                      scale: isSelected ? 1.06 : isActive ? 1.03 : 1,
                      filter: isDimmed ? 'blur(1.5px)' : 'blur(0px)',
                    }}
                    transition={{
                      duration: 0.7,
                      delay: 0.12 * index,
                      ease: [0.2, 0.9, 0.3, 1],
                    }}
                    whileHover={{ scale: isDimmed ? 1 : 1.045, y: isDimmed ? 0 : -8 }}
                    whileTap={{ scale: 0.975 }}
                    onMouseEnter={() => !selectedPortal && setHoveredPortal(portal.id)}
                    onMouseLeave={() => !selectedPortal && setHoveredPortal(null)}
                    onFocus={() => !selectedPortal && setHoveredPortal(portal.id)}
                    onBlur={() => !selectedPortal && setHoveredPortal(null)}
                    onClick={() => handlePortalClick(portal.id)}
                    className="group relative text-left cursor-pointer focus:outline-none"
                    aria-label={`Enter ${portal.title}`}
                    disabled={!!selectedPortal && selectedPortal !== portal.id}
                  >
                    <motion.div
                      className="absolute -inset-2 rounded-[2rem] blur-2xl transition-opacity duration-700"
                      animate={{
                        opacity: isActive ? 0.78 : 0.08,
                        scale: isActive ? 1.04 : 0.98,
                      }}
                      style={{
                        background: `linear-gradient(135deg, ${from}50, ${to}30)`,
                      }}
                    />

                    <motion.div
                      className="relative rounded-[1.65rem] p-7 md:p-8 overflow-hidden transition-all duration-500"
                      animate={{
                        boxShadow: isSelected
                          ? `0 35px 70px -14px rgba(0,0,0,0.92), 0 0 0 1px ${from}30, inset 0 1px 0 rgba(255,255,255,0.12)`
                          : isActive
                          ? `0 28px 60px -14px rgba(0,0,0,0.88), 0 0 0 1px ${from}25, inset 0 1px 0 ${from}18`
                          : '0 12px 34px -14px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)',
                        y: isSelected ? -4 : 0,
                      }}
                      style={{
                        background: isActive ? 'rgba(7, 7, 18, 0.78)' : 'rgba(5, 5, 15, 0.58)',
                        backdropFilter: 'blur(22px)',
                        border: `1px solid ${isActive ? from + '55' : 'rgba(255,255,255,0.08)'}`,
                      }}
                    >
                      {getPortalStateBadge(portal.id)}

                      <motion.div
                        className="absolute inset-0 rounded-[1.65rem] transition-opacity duration-500"
                        animate={{ opacity: isActive ? 1 : 0.3 }}
                        style={{
                          background: `linear-gradient(135deg, ${from}10, ${to}06)`,
                        }}
                      />

                      <div className="absolute inset-0 overflow-hidden rounded-[1.65rem]">
                        <motion.div
                          className="absolute -top-full -left-full w-[200%] h-[200%]"
                          animate={{
                            transform: isActive
                              ? 'translate(50%, 50%)'
                              : 'translate(-50%, -50%)',
                          }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                          style={{
                            background:
                              'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.02) 50%, transparent 55%)',
                          }}
                        />
                      </div>

                      {isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-[1.65rem] pointer-events-none"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.65 }}
                          style={{
                            padding: '1px',
                            background: `linear-gradient(135deg, ${from}70, transparent, ${to}65)`,
                            WebkitMask:
                              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                            WebkitMaskComposite: 'xor',
                            maskComposite: 'exclude',
                          }}
                        />
                      )}

                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute inset-0 rounded-[1.65rem] pointer-events-none"
                          style={{
                            background: `radial-gradient(circle at center, ${from}18 0%, transparent 60%)`,
                          }}
                        />
                      )}

                      <div className="relative z-10">
                        <motion.div
                          className="text-5xl md:text-6xl mb-4 inline-block"
                          animate={
                            isActive
                              ? {
                                  scale: [1, 1.13, 1],
                                  rotate: [0, -6, 6, 0],
                                  y: [0, -2, 0],
                                }
                              : {}
                          }
                          transition={{ duration: 0.7 }}
                          style={{
                            filter: isActive
                              ? `drop-shadow(0 0 28px ${from}90)`
                              : 'drop-shadow(0 0 10px rgba(255,255,255,0.1))',
                            transition: 'filter 0.4s ease',
                          }}
                        >
                          {portal.icon}
                        </motion.div>

                        <div className="flex items-center justify-between gap-4 mb-2">
                          <h3
                            className="text-xl md:text-2xl font-black transition-colors duration-300"
                            style={{
                              color: isActive ? from : '#fff',
                            }}
                          >
                            {portal.title}
                          </h3>

                          <AnimatePresence>
                            {isActive && (
                              <motion.div
                                initial={{ opacity: 0, x: 10, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: 8, scale: 0.95 }}
                                transition={{ duration: 0.28 }}
                                className="shrink-0"
                              >
                                <span
                                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-[0.24em] uppercase border"
                                  style={{
                                    color: from,
                                    borderColor: `${from}40`,
                                    background: `${from}10`,
                                    boxShadow: `0 0 18px ${from}20`,
                                  }}
                                >
                                  {isSelected ? 'Entering' : 'Enter'}
                                </span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        <p className="text-xs md:text-sm text-white/45 font-medium tracking-wide mb-3">
                          {portal.subtitle}
                        </p>

                        <p className="text-sm md:text-[15px] text-white/68 leading-relaxed min-h-[48px] md:min-h-[54px]">
                          {portalDescriptions[portal.id]}
                        </p>

                        <motion.div
                          className="mt-6 flex items-center justify-between gap-3"
                          animate={{
                            opacity: isDimmed ? 0.25 : 1,
                          }}
                        >
                          <div
                            className="h-px flex-1"
                            style={{
                              background: isActive
                                ? `linear-gradient(90deg, ${from}90, transparent)`
                                : 'linear-gradient(90deg, rgba(255,255,255,0.18), transparent)',
                            }}
                          />
                          <motion.div
                            className="flex items-center gap-2"
                            style={{
                              color: isActive ? from : 'rgba(255,255,255,0.24)',
                            }}
                            animate={isActive ? { x: [0, -4, 0] } : {}}
                            transition={{ duration: 1.2, repeat: Infinity }}
                          >
                            <span className="text-[11px] font-bold tracking-[0.22em] uppercase">
                              {isSelected ? 'Entering' : 'Begin'}
                            </span>
                            <span className="inline-block text-sm">←</span>
                          </motion.div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          <section className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-24">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-4xl relative overflow-hidden rounded-3xl p-8 md:p-12"
              style={{
                background: 'rgba(8,8,18,0.6)',
                border: '1px solid rgba(147,51,234,0.15)',
                backdropFilter: 'blur(24px)',
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(147,51,234,0.5), transparent)',
                }}
              />

              <div className="text-center mb-12">
                <motion.span
                  className="text-4xl md:text-5xl mb-4 inline-block"
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  👁️
                </motion.span>
                <h2
                  className="text-3xl md:text-5xl font-black mb-4"
                  style={{
                    background: 'linear-gradient(135deg, #fff, #c084fc)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  Find Your Kindred Spirits
                </h2>
                <p className="text-white/60 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                  After discovering your unique personality profile, explore a community of souls who share your essence. Real connections rooted in who you truly are.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-5 mb-10">
                {DEMO_SOULS.map((soul, i) => (
                  <motion.div
                    key={soul.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="group w-52 p-6 rounded-2xl transition-all duration-300"
                    style={{
                      background: 'rgba(147,51,234,0.05)',
                      border: '1px solid rgba(147,51,234,0.15)',
                    }}
                    whileHover={{
                      scale: 1.05,
                      background: 'rgba(147,51,234,0.1)',
                      borderColor: 'rgba(147,51,234,0.3)',
                    }}
                  >
                    <div className="text-4xl mb-4 text-center">{soul.avatar}</div>
                    
                    <p className="font-bold text-white/95 text-base mb-3 text-center truncate">
                      {soul.username}
                    </p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${soul.similarity}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
                          className="h-full rounded-full"
                          style={{
                            background: 'linear-gradient(90deg, #9333ea, #c084fc)',
                          }}
                        />
                      </div>
                      <span className="text-sm font-bold text-purple-400">
                        {soul.similarity}%
                      </span>
                    </div>
                    
                    <div className="text-center">
                      <span
                        className="text-[11px] px-3 py-1.5 rounded-full inline-block font-medium"
                        style={{
                          background: 'rgba(201,165,59,0.1)',
                          border: '1px solid rgba(201,165,59,0.25)',
                          color: '#c9a53b',
                        }}
                      >
                        {soul.dominantArchetype}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="w-full px-6 py-4 rounded-xl font-semibold text-sm md:text-base transition-all duration-300"
                style={{
                  background: 'rgba(147,51,234,0.1)',
                  border: '1px solid rgba(147,51,234,0.25)',
                  color: '#c084fc',
                }}
                whileHover={{
                  scale: 1.02,
                  background: 'rgba(147,51,234,0.15)',
                  borderColor: 'rgba(147,51,234,0.4)',
                }}
                onClick={() => navigate('/explore')}
              >
                Explore the community →
              </motion.button>
            </motion.div>
          </section>

          <motion.footer
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-4xl mx-auto px-4 py-16"
          >
            <div className="relative mb-6">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />
              <div className="absolute inset-0 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-[#c9a53b]/50 to-transparent blur-[1px]" />
            </div>

            <div className="text-center">
              <p className="text-white/18 text-[10px] tracking-[0.35em] uppercase mb-4">
                A journey into the self
              </p>

              <div className="flex flex-col items-center gap-2">
                <p className="text-white/62 text-sm md:text-base">
                  Designed & Developed by{' '}
                  <span className="text-[#d7b45a] font-semibold tracking-[0.08em]">
                    Malek Luka
                  </span>
                </p>

                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs md:text-sm text-white/38">
                  <a
                    href="tel:+963985808223"
                    className="group inline-flex items-center gap-2 transition-all duration-300 hover:text-white/80"
                  >
                    <span className="text-white/24 group-hover:text-[#d7b45a] transition-colors duration-300">
                      📞
                    </span>
                    <span className="relative">
                      +963 985 808 223
                      <span className="absolute left-0 -bottom-1 h-px w-0 bg-gradient-to-r from-[#d7b45a]/70 to-transparent transition-all duration-300 group-hover:w-full" />
                    </span>
                  </a>

                  <a
                    href="https://www.instagram.com/lu.x13_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 transition-all duration-300 hover:text-white/80"
                  >
                    <span className="text-white/24 group-hover:text-[#d7b45a] transition-colors duration-300">
                      📷
                    </span>
                    <span className="relative">
                      @lu.x13_
                      <span className="absolute left-0 -bottom-1 h-px w-0 bg-gradient-to-r from-[#d7b45a]/70 to-transparent transition-all duration-300 group-hover:w-full" />
                    </span>
                  </a>
                </div>
              </div>

              <p className="text-white/12 text-[10px] mt-5 tracking-[0.22em] uppercase">
                © 2026 Who Am I
              </p>
            </div>
          </motion.footer>
        </div>

        <style>{`
          @keyframes floatUp {
            0% {
              transform: translateY(0) rotate(0deg);
              opacity: 0;
            }
            5% {
              opacity: 0.6;
            }
            90% {
              opacity: 0.3;
            }
            100% {
              transform: translateY(-110vh) rotate(360deg);
              opacity: 0;
            }
          }

          @keyframes glowPulseHome {
            0% {
              opacity: 0.08;
              transform: scale(1);
            }
            100% {
              opacity: 0.18;
              transform: scale(1.05);
            }
          }
        `}</style>
      </motion.div>
    </AppShell>
  );
}