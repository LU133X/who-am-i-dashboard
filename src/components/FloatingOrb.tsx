import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface FloatingOrbProps {
  hasIdentity: boolean;
  archetypeColor?: string;
}

export function FloatingOrb({ hasIdentity, archetypeColor = '#9333ea' }: FloatingOrbProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    let inactivityTimer: NodeJS.Timeout;

    const resetTimer = () => {
      setIsVisible(true);
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        if (!isOpen) setIsVisible(false);
      }, 4000);
    };

    const handleActivity = () => resetTimer();

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('scroll', handleActivity);
    window.addEventListener('keydown', handleActivity);
    
    resetTimer();

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      clearTimeout(inactivityTimer);
    };
  }, [isOpen]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) * 0.15;
    const deltaY = (e.clientY - centerY) * 0.15;
    
    setMousePos({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const menuItems = hasIdentity
    ? [
        { label: 'My Identity', icon: '🌀', action: () => navigate('/profile') },
        { label: 'Explore Souls', icon: '🔮', action: () => navigate('/explore') },
        { label: 'Worlds', icon: '🌌', action: () => scrollToPortals() },
      ]
    : [
        { label: 'Start Journey', icon: '✨', action: () => scrollToPortals() },
      ];

  const scrollToPortals = () => {
    const element = document.getElementById('portals-section');
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setIsOpen(false);
  };

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ 
        opacity: isVisible ? 1 : 0.25,
        scale: isVisible ? 1 : 0.92,
        y: 0,
      }}
      transition={{ duration: 0.4 }}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-20 right-0 flex flex-col gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
          >
            {menuItems.map((item, index) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: 20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, x: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={item.action}
                className="group flex items-center gap-3 px-5 py-3 rounded-2xl backdrop-blur-xl transition-all duration-300"
                style={{
                  background: 'rgba(10, 10, 20, 0.85)',
                  border: `1px solid ${archetypeColor}30`,
                  boxShadow: `0 8px 32px ${archetypeColor}20`,
                }}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-white/90 font-semibold text-sm whitespace-nowrap">
                  {item.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="relative w-16 h-16 rounded-full cursor-pointer focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          x: mousePos.x,
          y: mousePos.y,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        aria-label={isOpen ? 'Close menu' : 'Open navigation menu'}
      >
        <motion.div
          className="absolute inset-0 rounded-full blur-xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background: `radial-gradient(circle, ${archetypeColor}60, transparent)`,
          }}
        />

        <motion.div
          className="relative w-full h-full rounded-full overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${archetypeColor}40, ${archetypeColor}20)`,
            border: `2px solid ${archetypeColor}60`,
            boxShadow: `0 0 40px ${archetypeColor}40, inset 0 0 20px ${archetypeColor}20`,
          }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              background: `radial-gradient(circle, ${archetypeColor}80, transparent 70%)`,
            }}
          />

          <div className="absolute inset-0 flex items-center justify-center text-2xl">
            <motion.span
              animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              {hasIdentity ? '🌀' : '✨'}
            </motion.span>
          </div>
        </motion.div>

        <motion.div
          className="absolute inset-0 rounded-full border-2 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{ borderColor: archetypeColor }}
          animate={{
            scale: [1, 1.5],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        />
      </motion.button>
    </motion.div>
  );
}