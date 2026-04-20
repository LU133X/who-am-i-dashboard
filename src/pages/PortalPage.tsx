import { useParams, useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { worksData, themeConfig, type Category, type Work } from '../data/works';
import Particles from '../components/Particles';

// ============================================================
// ENERGY LINES (useMemo)
// ============================================================
const generateEnergyLines = () => Array.from({ length: 8 }).map((_, i) => ({
  left: 5 + i * 12,
  color: i % 2 === 0 ? '#FF336640' : '#FF6B3540',
  duration: 2 + i * 0.4,
  delay: i * 0.3,
}));

// ============================================================
// NEON STREAKS (useMemo)
// ============================================================
const generateNeonStreaks = () => Array.from({ length: 5 }).map((_, i) => ({
  left: 15 + i * 18,
  color: i % 2 === 0 ? '#9C27B030' : '#E91E6330',
  duration: 4 + i * 0.8,
  delay: i * 0.6,
}));

// ============================================================
// DUST PARTICLES (useMemo)
// ============================================================
const generateDustParticles = () => Array.from({ length: 12 }).map(() => ({
  size: Math.random() * 3 + 1,
  opacity: Math.random() * 0.3 + 0.1,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: Math.random() * 8 + 8,
  delay: Math.random() * 5,
}));

// ============================================================
// WORK SLIDE Component
// ============================================================
function WorkSlide({
  work,
  index,
  isActive,
  theme,
  category,
  onEnter,
  totalWorks,
}: {
  work: Work;
  index: number;
  isActive: boolean;
  theme: typeof themeConfig.anime;
  category: Category;
  onEnter: (name: string) => void;
  totalWorks: number;
}) {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [btnHover, setBtnHover] = useState(false);
  const slideRef = useRef<HTMLDivElement>(null);
  const frameIdRef = useRef<number>(0);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!slideRef.current) return;
    if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current);
    frameIdRef.current = requestAnimationFrame(() => {
      const rect = slideRef.current!.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    });
  }, []);

  const isEven = index % 2 === 0;
  const underlineOrigin = isEven ? 'right' : 'left';

  return (
    <motion.div
      ref={slideRef}
      onMouseMove={handleMouseMove}
      className="snap-section relative w-full flex items-center justify-center overflow-hidden"
      style={{ minHeight: '100vh' }}
    >
      {/* Per-slide ambient color shift */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        style={{
          background: `
            radial-gradient(ellipse at ${mousePos.x * 100}% ${mousePos.y * 100}%, ${work.color}22 0%, transparent 50%),
            radial-gradient(ellipse at ${isEven ? '20%' : '80%'} 70%, ${work.color}15 0%, transparent 60%)
          `,
        }}
      />

      {/* Horizontal light beam */}
      {(category === 'anime' || category === 'series') && isActive && (
        <motion.div
          className="absolute pointer-events-none"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.15, scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          style={{
            top: '50%',
            left: 0,
            right: 0,
            height: '1px',
            background: `linear-gradient(90deg, transparent, ${theme.primary}, transparent)`,
            boxShadow: `0 0 30px 10px ${theme.glow}`,
            transformOrigin: isEven ? 'left' : 'right',
          }}
        />
      )}

      {/* Cinema letterbox bars */}
      {category === 'movies' && (
        <>
          <div className="absolute top-0 left-0 right-0 h-[8vh] bg-black/60 pointer-events-none" style={{ zIndex: 5 }} />
          <div className="absolute bottom-0 left-0 right-0 h-[8vh] bg-black/60 pointer-events-none" style={{ zIndex: 5 }} />
        </>
      )}

      {/* Warm light overlay */}
      {category === 'books' && isActive && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ duration: 2 }}
          style={{
            background: 'radial-gradient(ellipse at 30% 20%, rgba(255,200,100,0.3) 0%, transparent 50%)',
          }}
        />
      )}

      {/* Section divider */}
      {index > 0 && (
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.primary}30, transparent)`,
          }}
        />
      )}

      {/* MAIN CONTENT */}
      <div className={`relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-20`}>
        {/* Giant Icon with aura */}
        <motion.div
          className="flex-shrink-0 relative"
          initial={{ opacity: 0, scale: 0.3, rotate: -20 }}
          animate={isActive ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0.2, scale: 0.6, rotate: -10 }}
          transition={{ duration: 0.9, ease: [0.2, 0.9, 0.3, 1], delay: 0.1 }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={isActive ? {
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            } : { scale: 1, opacity: 0 }}
            transition={{
              duration: category === 'anime' ? 2 : category === 'books' ? 6 : 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              background: `radial-gradient(circle, ${work.color}40 0%, transparent 70%)`,
              filter: `blur(30px)`,
              transform: 'scale(2)',
            }}
          />

          <motion.div
            className="text-[7rem] md:text-[11rem] leading-none select-none relative"
            animate={isActive ? {
              y: [0, category === 'anime' ? -15 : -8, 0],
              rotate: category === 'anime' ? [0, 5, -5, 0] : [0, 2, -2, 0],
            } : {}}
            transition={{
              duration: category === 'anime' ? 2 : category === 'books' ? 6 : 3.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              filter: `drop-shadow(0 0 50px ${work.color}90) drop-shadow(0 0 100px ${work.color}50)`,
            }}
          >
            {work.icon}
          </motion.div>
        </motion.div>

        {/* Text content */}
        <div className={`flex-1 ${isEven ? 'text-center md:text-right' : 'text-center md:text-left'}`}>
          {/* Large background number */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? 40 : -40 }}
            animate={isActive ? { opacity: 0.06, x: 0 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-[8rem] md:text-[14rem] font-black absolute ${isEven ? '-top-10 -right-4 md:right-0' : '-top-10 -left-4 md:left-0'} pointer-events-none select-none leading-none`}
            style={{ color: theme.primary }}
          >
            {String(index + 1).padStart(2, '0')}
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 0.7, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-xs md:text-sm font-bold mb-3 tracking-widest uppercase"
            style={{ color: theme.primary }}
          >
            「 {work.tagline} 」
          </motion.p>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 20 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.9, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-5 leading-[1.1]"
            style={{
              background: `linear-gradient(135deg, #fff 30%, ${theme.primary} 100%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              textShadow: 'none',
            }}
          >
            {work.name}
          </motion.h2>

          {/* Animated underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`h-[2px] w-32 md:w-48 mb-6 ${isEven ? 'mr-auto md:mr-0 md:ml-auto' : 'ml-auto md:ml-0 md:mr-auto'} mx-auto md:mx-0`}
            style={{
              background: `linear-gradient(90deg, ${theme.primary}, transparent)`,
              transformOrigin: underlineOrigin,
              boxShadow: `0 0 10px ${theme.glow}`,
            }}
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 0.65, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-base md:text-xl text-white/60 mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed"
          >
            {work.desc}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <motion.button
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.stopPropagation();
                onEnter(work.name);
              }}
              className="group relative inline-flex items-center gap-3 px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg overflow-hidden transition-all duration-500 cursor-pointer"
              style={{
                border: `2px solid ${theme.primary}`,
                color: btnHover ? '#000' : theme.primary,
                background: btnHover ? theme.primary : 'transparent',
                boxShadow: btnHover ? `0 0 50px ${theme.glow}, 0 20px 40px -10px ${theme.glow}` : `0 0 0px transparent`,
              }}
            >
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0.1) 50%, transparent 55%)',
                  animation: btnHover ? 'shineSweep 1.5s ease infinite' : 'none',
                }}
              />
              <span className="relative z-10">✨ ادخل العالم ✨</span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      {index < totalWorks - 1 && isActive && (
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          style={{ zIndex: 15 }}
        >
          <span className="text-[10px] text-white/30 tracking-widest uppercase">اسحب لأسفل</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-9 rounded-full flex items-start justify-center pt-2"
            style={{ border: `1px solid ${theme.primary}40` }}
          >
            <motion.div
              className="w-1 h-2.5 rounded-full"
              style={{ background: theme.primary }}
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}

// ============================================================
// NAVIGATION DOTS Component
// ============================================================
function NavDots({
  works,
  activeIndex,
  theme,
  onDotClick,
}: {
  works: Work[];
  activeIndex: number;
  theme: typeof themeConfig.anime;
  onDotClick: (index: number) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="fixed left-3 md:left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4"
    >
      {works.map((work, i) => (
        <button
          key={i}
          onClick={() => onDotClick(i)}
          className="group relative flex items-center gap-3 cursor-pointer"
          title={work.name}
        >
          <span
            className="absolute right-full mr-3 whitespace-nowrap text-[10px] font-bold px-3 py-1.5 rounded-full backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-x-2 group-hover:translate-x-0"
            style={{
              background: `${theme.primary}15`,
              color: theme.primary,
              border: `1px solid ${theme.primary}25`,
            }}
          >
            {work.name}
          </span>

          <motion.div
            animate={{
              width: activeIndex === i ? 24 : 10,
              height: activeIndex === i ? 3 : 3,
              opacity: activeIndex === i ? 1 : 0.25,
            }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="rounded-full transition-all duration-300"
            style={{
              background: activeIndex === i ? theme.primary : 'rgba(255,255,255,0.4)',
              boxShadow: activeIndex === i ? `0 0 12px ${theme.glow}` : 'none',
            }}
          />
        </button>
      ))}
    </motion.div>
  );
}

// ============================================================
// PORTAL PAGE MAIN (بدون صور خلفية)
// ============================================================
export default function PortalPage() {
  const { category: catParam } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const category = (['anime', 'movies', 'series', 'books'].includes(catParam || '') ? catParam : 'anime') as Category;
  const data = worksData[category];
  const theme = themeConfig[category];

  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [entered, setEntered] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement[]>([]);
  const frameIdRef = useRef<number>(0);
  const isScrollingRef = useRef(false);

  const { scrollY } = useScroll({ container: containerRef });
  const bgY = useTransform(scrollY, [0, 5000], [0, -200]);

  // Particles (useMemo)
  const energyLines = useMemo(() => generateEnergyLines(), []);
  const neonStreaks = useMemo(() => generateNeonStreaks(), []);
  const dustParticles = useMemo(() => generateDustParticles(), []);

  // Mouse tracking with throttling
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

  // Intro
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
      setEntered(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Intersection Observer
  useEffect(() => {
    if (!entered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionsRef.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1 && idx !== activeIndex) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { threshold: 0.4, root: containerRef.current }
    );

    const currentSections = sectionsRef.current;
    currentSections.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [entered, activeIndex]);

  // Keyboard Navigation
  useEffect(() => {
    if (!entered) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (activeIndex < data.works.length - 1) {
          scrollToIndex(activeIndex + 1);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (activeIndex > 0) {
          scrollToIndex(activeIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [entered, activeIndex, data.works.length]);

  const scrollToIndex = useCallback((index: number) => {
    const el = sectionsRef.current[index];
    if (el) {
      isScrollingRef.current = true;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveIndex(index);
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 500);
    }
  }, []);

  const handleEnterWork = useCallback((workName: string) => {
    const normalizedName = workName.trim();
    
    console.log('🔍 Selected work:', `"${normalizedName}"`);
    console.log('📂 Category:', category);

    const specialCases: Record<string, string> = {
      // أفلام
      'Fast & Furious': 'fast_furious',

      // مسلسلات
      'The Office': 'the-office-us',
      'Stranger Things': 'stranger-things',
      'Breaking Bad': 'breaking-bad',
      'Game of Thrones': 'game-of-thrones',
      'Friends': 'friends',

      // كتب
      '1984': '1984-george-orwell',
      'The Witcher': 'the_witcher_book',
      'Pride and Prejudice': 'pride_and_prejudice_book',
      'The Hobbit': 'the_hobbit_book',
      'The Silent Patient': 'the-silent-patient-book',
    };
    
    let workId = specialCases[normalizedName];
    
    if (!workId) {
      console.log('⚠️ لم يتم العثور على تطابق في specialCases، جاري التوليد التلقائي...');
      workId = normalizedName
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/&/g, 'and')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
      console.log('🔄 Generated workId:', workId);
    } else {
      console.log('✅ Found in specialCases:', workId);
    }
    
    const finalPath = `/quiz/${workId}?category=${category}`;
    console.log('🧭 Navigating to:', finalPath);
    
    navigate(finalPath);
  }, [navigate, category]);

  const handleBack = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const setSectionRef = useCallback((el: HTMLDivElement | null, index: number) => {
    if (el) {
      sectionsRef.current[index] = el;
    }
  }, []);

  // Mood config
  const moodConfig = {
    anime: { bgScale: 1.18, speed: 0.15, glow: 0.55, zoom: 18, blur: 0 },
    movies: { bgScale: 1.08, speed: 0.4, glow: 0.35, zoom: 25, blur: 0 },
    series: { bgScale: 1.12, speed: 0.25, glow: 0.5, zoom: 20, blur: 0 },
    books: { bgScale: 1.06, speed: 0.6, glow: 0.25, zoom: 30, blur: 0 },
  }[category];

  // Page transition variants
  const pageVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 }
  };

  return (
    <AppShell>
      <motion.div
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="h-screen w-screen overflow-hidden relative"
        style={{ background: '#03030a' }}
      >
        {/* INTRO SEQUENCE */}
        <AnimatePresence>
          {showIntro && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
              style={{ background: '#000' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.div
                className="absolute rounded-full"
                initial={{ width: 0, height: 0, opacity: 0.8 }}
                animate={{
                  width: ['0px', '600px', '3000px'],
                  height: ['0px', '600px', '3000px'],
                  opacity: [0.8, 0.4, 0],
                }}
                transition={{ duration: 2.5, ease: 'easeOut', delay: 0.3 }}
                style={{
                  border: `2px solid ${theme.primary}`,
                  boxShadow: `0 0 60px ${theme.glow}, inset 0 0 60px ${theme.glow}`,
                }}
              />

              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 0.5, 0.2],
                }}
                transition={{ duration: 2, ease: 'easeOut', delay: 0.2 }}
                style={{
                  background: `radial-gradient(circle at center, ${theme.glowStrong} 0%, ${theme.glow} 20%, transparent 50%)`,
                }}
              />

              <motion.div className="text-center relative z-10">
                <motion.div
                  className="text-8xl md:text-[12rem] mb-6 inline-block"
                  initial={{ scale: 0, rotate: -30, opacity: 0 }}
                  animate={{
                    scale: [0, 1.4, 1],
                    rotate: [-30, 10, 0],
                    opacity: [0, 1, 1],
                  }}
                  transition={{
                    duration: 1.2,
                    ease: [0.2, 0.9, 0.3, 1],
                    times: [0, 0.6, 1],
                  }}
                  style={{
                    filter: `drop-shadow(0 0 80px ${theme.glowStrong})`,
                  }}
                >
                  {data.icon}
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 40, letterSpacing: '0.5em' }}
                  animate={{ opacity: 1, y: 0, letterSpacing: '0.15em' }}
                  transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
                  className="text-3xl md:text-5xl font-black tracking-widest"
                  style={{
                    background: `linear-gradient(135deg, #fff 30%, ${theme.primary})`,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  {data.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="text-sm text-white/40 mt-4"
                >
                  {data.desc}
                </motion.p>

                <motion.div className="mt-8 w-48 h-[2px] mx-auto rounded-full overflow-hidden bg-white/5">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, ease: 'linear', delay: 0.3 }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${theme.gradientStart}, ${theme.gradientEnd})`,
                      boxShadow: `0 0 15px ${theme.glow}`,
                    }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== BACKGROUND LAYER - WITHOUT IMAGES ===== */}
        <motion.div
          className="fixed inset-0"
          style={{
            backgroundColor: '#03030a',
            transform: `scale(${moodConfig.bgScale}) translate(${(mousePos.x - 0.5) * 20}px, ${(mousePos.y - 0.5) * 20}px)`,
            transition: `transform ${moodConfig.speed}s ease-out`,
            y: bgY,
            animation: `bgZoomSlow ${moodConfig.zoom}s ease-in-out infinite alternate`,
            willChange: 'transform',
          }}
        />

        {/* GLOW / LIGHTING LAYERS */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 15%, ${theme.glow} 0%, transparent 55%)`,
            opacity: moodConfig.glow * 0.7,
            animation: `glowPulse ${category === 'anime' ? 3 : category === 'books' ? 8 : 5}s ease-in-out infinite alternate`,
          }}
        />

        {category === 'anime' && (
          <>
            <div className="fixed inset-0 pointer-events-none" style={{
              background: 'radial-gradient(ellipse at 0% 50%, rgba(255,51,102,0.12) 0%, transparent 40%)',
              animation: 'glowPulse 4s ease-in-out infinite alternate-reverse',
            }} />
            <div className="fixed inset-0 pointer-events-none" style={{
              background: 'radial-gradient(ellipse at 100% 80%, rgba(255,107,53,0.1) 0%, transparent 40%)',
              animation: 'glowPulse 5s ease-in-out infinite alternate',
            }} />
          </>
        )}
        {category === 'movies' && (
          <div className="fixed inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse at 50% 100%, rgba(0,212,255,0.08) 0%, transparent 40%)',
          }} />
        )}
        {category === 'series' && (
          <>
            <div className="fixed inset-0 pointer-events-none" style={{
              background: 'radial-gradient(ellipse at 80% 20%, rgba(233,30,99,0.1) 0%, transparent 40%)',
              animation: 'glowPulse 6s ease-in-out infinite alternate',
            }} />
            <div className="fixed inset-0 pointer-events-none" style={{
              background: 'radial-gradient(ellipse at 20% 80%, rgba(156,39,176,0.1) 0%, transparent 40%)',
              animation: 'glowPulse 4s ease-in-out infinite alternate-reverse',
            }} />
          </>
        )}
        {category === 'books' && (
          <div className="fixed inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse at 40% 30%, rgba(255,200,100,0.08) 0%, transparent 45%)',
            animation: 'glowPulse 10s ease-in-out infinite alternate',
          }} />
        )}

        {/* Mouse-following spotlight */}
        <div
          className="fixed inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle 300px at ${mousePos.x * 100}% ${mousePos.y * 100}%, ${theme.glow} 0%, transparent 100%)`,
            opacity: 0.15,
          }}
        />

        {/* Depth gradients */}
        <div className="fixed inset-0 pointer-events-none" style={{
          background: `linear-gradient(to bottom, #03030a 0%, transparent 15%, transparent 85%, #03030a 100%)`,
        }} />
        <div className="fixed inset-0 pointer-events-none" style={{
          background: `linear-gradient(to right, #03030a40 0%, transparent 20%, transparent 80%, #03030a40 100%)`,
        }} />

        {/* Vignette */}
        <div className="fixed inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, #03030a 100%)',
          opacity: 0.65,
        }} />

        {/* PARTICLES */}
        {entered && (
          <Particles
            color={theme.primary}
            count={theme.particleCount}
            mood={theme.mood}
          />
        )}

        {/* ANIME: Energy Lines */}
        {category === 'anime' && entered && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 3 }}>
            {energyLines.map((line, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  left: `${line.left}%`,
                  top: '-20%',
                  width: '1px',
                  height: '20%',
                  background: `linear-gradient(to bottom, transparent, ${line.color}, transparent)`,
                  animation: `energyLineFast ${line.duration}s linear infinite`,
                  animationDelay: `${line.delay}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* SERIES: Neon Streaks */}
        {category === 'series' && entered && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 3 }}>
            {neonStreaks.map((streak, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  left: `${streak.left}%`,
                  top: '-15%',
                  width: '2px',
                  height: '15%',
                  background: `linear-gradient(to bottom, transparent, ${streak.color}, transparent)`,
                  animation: `energyLine ${streak.duration}s linear infinite`,
                  animationDelay: `${streak.delay}s`,
                  borderRadius: '2px',
                  boxShadow: `0 0 8px ${streak.color}`,
                }}
              />
            ))}
          </div>
        )}

        {/* BOOKS: Floating dust motes */}
        {category === 'books' && entered && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 3 }}>
            {dustParticles.map((particle, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  background: `rgba(205, 164, 94, ${particle.opacity})`,
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  animation: `dustFloat ${particle.duration}s ease-in-out infinite`,
                  animationDelay: `${particle.delay}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* NAVIGATION UI */}
        {entered && (
          <>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              onClick={handleBack}
              className="fixed top-5 right-5 md:top-8 md:right-10 z-50 flex items-center gap-2 px-5 py-2.5 rounded-full text-xs md:text-sm font-bold backdrop-blur-xl cursor-pointer transition-all duration-300 group"
              style={{
                background: 'rgba(0,0,0,0.5)',
                border: `1px solid ${theme.primary}25`,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              <span className="group-hover:text-white transition-colors">↩ العودة</span>
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}20, transparent)`,
                }}
              />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="fixed top-5 left-5 md:top-8 md:left-10 z-50 flex items-center gap-2.5 px-4 py-2 rounded-full backdrop-blur-xl"
              style={{
                background: 'rgba(0,0,0,0.4)',
                border: `1px solid ${theme.primary}15`,
              }}
            >
              <span className="text-lg">{data.icon}</span>
              <span className="text-[11px] font-black tracking-wider" style={{ color: theme.primary }}>
                {data.title}
              </span>
            </motion.div>

            <NavDots
              works={data.works}
              activeIndex={activeIndex}
              theme={theme}
              onDotClick={scrollToIndex}
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="fixed bottom-6 right-6 md:bottom-8 md:right-10 z-50 flex items-baseline gap-1"
            >
              <span className="text-2xl font-black" style={{ color: theme.primary }}>
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-white/15 text-sm mx-0.5">/</span>
              <span className="text-xs text-white/25 font-bold">
                {String(data.works.length).padStart(2, '0')}
              </span>
            </motion.div>
          </>
        )}

        {/* SCROLLABLE FULL-SCREEN SECTIONS */}
        {entered && (
          <div
            ref={containerRef}
            className="snap-container relative"
            style={{ zIndex: 10 }}
          >
            {data.works.map((work, index) => (
              <div
                key={work.name}
                ref={(el) => setSectionRef(el, index)}
              >
                <WorkSlide
                  work={work}
                  index={index}
                  isActive={activeIndex === index}
                  theme={theme}
                  category={category}
                  onEnter={handleEnterWork}
                  totalWorks={data.works.length}
                />
              </div>
            ))}

            {/* Final CTA section */}
            <div className="snap-section flex items-center justify-center relative" style={{ minHeight: '100vh' }}>
              <motion.div
                className="text-center relative z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.5 }}
              >
                <motion.div
                  className="text-7xl md:text-8xl mb-8 inline-block"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ filter: `drop-shadow(0 0 40px ${theme.glow})` }}
                >
                  {data.icon}
                </motion.div>

                <h2
                  className="text-3xl md:text-5xl font-black mb-4"
                  style={{
                    background: `linear-gradient(135deg, #fff, ${theme.primary})`,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  اختر عالمك
                </h2>
                <p className="text-white/30 text-sm mb-10 max-w-sm mx-auto">
                  اسحب لأعلى لاستكشاف العوالم أو عد للبوابات
                </p>

                <motion.button
                  onClick={handleBack}
                  whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${theme.glow}` }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 rounded-full font-bold text-sm transition-all duration-300 cursor-pointer"
                  style={{
                    border: `2px solid ${theme.primary}50`,
                    color: theme.primary,
                    background: 'rgba(0,0,0,0.3)',
                  }}
                >
                  ↩ العودة للبوابات الرئيسية
                </motion.button>
              </motion.div>
            </div>
          </div>
        )}

        {/* GLOBAL ANIMATIONS */}
        <style>{`
          @keyframes bgZoomSlow {
            0% { transform: scale(${moodConfig.bgScale}); }
            100% { transform: scale(${moodConfig.bgScale + 0.04}); }
          }

          @keyframes glowPulse {
            0% { opacity: 0.15; transform: scale(1); }
            100% { opacity: 0.4; transform: scale(1.03); }
          }

          @keyframes energyLine {
            0% { transform: translateY(-100%); opacity: 0; }
            15% { opacity: 0.6; }
            85% { opacity: 0.2; }
            100% { transform: translateY(800%); opacity: 0; }
          }

          @keyframes energyLineFast {
            0% { transform: translateY(-100%) scaleY(0.5); opacity: 0; }
            10% { opacity: 0.5; }
            80% { opacity: 0.1; }
            100% { transform: translateY(600%) scaleY(2); opacity: 0; }
          }

          @keyframes dustFloat {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.2; }
            25% { transform: translate(15px, -20px) scale(1.2); opacity: 0.4; }
            50% { transform: translate(-10px, -35px) scale(0.8); opacity: 0.3; }
            75% { transform: translate(20px, -15px) scale(1.1); opacity: 0.5; }
          }

          @keyframes shineSweep {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
        `}</style>
      </motion.div>
    </AppShell>
  );
}