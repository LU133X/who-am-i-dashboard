import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, type ReactNode } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { NotificationsDropdown } from './NotificationsDropdown';

// ============================================================
// TYPES
// ============================================================
interface AppShellProps {
  children: ReactNode;
  /** إخفاء الـ header — للصفحات full-screen مثل PortalPage و QuizPage */
  hideHeader?: boolean;
  /** إخفاء الـ footer — للصفحات full-screen أو التي لها footer خاص */
  hideFooter?: boolean;
  /** جعل الـ header شفافاً يطفو فوق المحتوى — للصفحات ذات الخلفيات السينمائية */
  transparentHeader?: boolean;
}

// ============================================================
// NAV LINK
// ============================================================
function NavLink({ to, active, children }: { to: string; active: boolean; children: ReactNode }) {
  return (
    <Link
      to={to}
      className={`relative text-sm font-medium transition-colors duration-200 hover:text-white ${
        active ? 'text-[#c9a53b]' : 'text-white/50'
      }`}
    >
      {children}
      <AnimatePresence>
        {active && (
          <motion.span
            layoutId="nav-indicator"
            className="absolute -bottom-1 left-0 h-px w-full"
            style={{
              background: 'linear-gradient(90deg, #c9a53b, transparent)',
              boxShadow: '0 0 6px rgba(201,165,59,0.6)',
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </Link>
  );
}

// ============================================================
// APP SHELL
// ============================================================
export function AppShell({ children, hideHeader, hideFooter, transparentHeader }: AppShellProps) {
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/explore', label: 'Explore' },
    { to: '/profile', label: t.nav.profile },
    { to: '/leaderboard', label: t.nav.leaderboard },
    { to: '/compare', label: t.nav.compare },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#06070b' }}>

      {/* ══ HEADER ══════════════════════════════════════════ */}
      {!hideHeader && (
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`z-50 ${transparentHeader ? 'absolute top-0 left-0 right-0' : 'sticky top-0'}`}
          style={{
            background: transparentHeader
              ? 'linear-gradient(to bottom, rgba(6,7,11,0.95), transparent)'
              : 'rgba(6,7,11,0.85)',
            backdropFilter: transparentHeader ? 'none' : 'blur(20px)',
            borderBottom: transparentHeader ? 'none' : '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

            {/* Brand */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <motion.span
                className="text-2xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                🌀
              </motion.span>
              <span
                className="text-lg font-black tracking-wide"
                style={{
                  background: 'linear-gradient(135deg, #c9a53b, #f0cc6e, #c9a53b)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  animation: 'shimmer 4s linear infinite',
                }}
              >
                {t.brand}
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map(link => (
                <NavLink key={link.to} to={link.to} active={location.pathname === link.to}>
                  {link.label}
                </NavLink>
              ))}

              {/* Auth + Notifications */}
              {user ? (
                <div className="flex items-center gap-4">
                  <NotificationsDropdown />
                  <span className="text-xs text-white/30">{user.email}</span>
                  <button
                    onClick={() => void signOut()}
                    className="text-xs text-rose-400/70 hover:text-rose-300 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className={`relative overflow-hidden text-sm font-bold px-5 py-2 rounded-full transition-all duration-300 ${
                    location.pathname === '/auth'
                      ? 'text-black'
                      : 'text-[#c9a53b] hover:text-black'
                  }`}
                  style={{
                    background: location.pathname === '/auth'
                      ? '#c9a53b'
                      : 'rgba(201,165,59,0.1)',
                    border: '1px solid rgba(201,165,59,0.3)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = '#c9a53b';
                  }}
                  onMouseLeave={e => {
                    if (location.pathname !== '/auth') {
                      (e.currentTarget as HTMLElement).style.background = 'rgba(201,165,59,0.1)';
                    }
                  }}
                >
                  {t.nav.auth}
                </Link>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-white/60"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-px bg-white/60"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-white/60"
              />
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden overflow-hidden border-t border-white/5"
                style={{ background: 'rgba(6,7,11,0.98)', backdropFilter: 'blur(20px)' }}
              >
                <nav className="flex flex-col px-5 py-4 gap-4">
                  {navLinks.map(link => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-sm font-medium py-2 transition-colors ${
                        location.pathname === link.to ? 'text-[#c9a53b]' : 'text-white/50'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    to="/auth"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-[#c9a53b] py-2"
                  >
                    {t.nav.auth}
                  </Link>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}

      {/* ══ MAIN ════════════════════════════════════════════ */}
      <main className="flex-1">{children}</main>

      {/* ══ FOOTER ══════════════════════════════════════════ */}
      {!hideFooter && (
        <footer
          className="border-t py-8 text-center relative overflow-hidden"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        >
          {/* Subtle glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 100%, rgba(201,165,59,0.04) 0%, transparent 60%)',
            }}
          />
          <div className="relative z-10">
            <p className="text-white/20 text-[10px] tracking-[0.35em] uppercase mb-3">
              Crafted for the portal experience
            </p>
            <p className="text-white/50 text-sm">
              Designed & Developed by{' '}
              <span
                className="font-semibold"
                style={{ color: '#c9a53b' }}
              >
                Malek Luka
              </span>
            </p>
            <div className="flex items-center justify-center gap-5 mt-3 text-xs text-white/25">
              <a href="tel:+963985808223" className="hover:text-white/60 transition-colors">
                📞 +963 985 808 223
              </a>
              <a
                href="https://www.instagram.com/lu.x13_"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/60 transition-colors"
              >
                📷 @lu.x13_
              </a>
            </div>
            <p className="text-white/10 text-[10px] mt-4 tracking-[0.22em] uppercase">
              © 2026 Who Am I — v2.0
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}