import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import HomePage from './pages/HomePage';
import PortalPage from './pages/PortalPage';
import QuizPage from './pages/QuizPage';
import { ProfilePage } from './pages/ProfilePage';
import { AuthPage } from './pages/AuthPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ComparePage } from './pages/ComparePage';
import { ExplorePage } from './pages/ExplorePage';
import NotFound from './pages/NotFound';
import AuthCallback from './pages/AuthCallback';

function AnimatedRoutes() {
  const location = useLocation();

  const pageVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 }
  };

  const pageTransition = {
    duration: 0.4,
    ease: [0.25, 0.1, 0.25, 1] as any
  };

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <HomePage />
            </motion.div>
          } 
        />
        <Route 
          path="/portal/:category" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <PortalPage />
            </motion.div>
          } 
        />
        <Route 
          path="/quiz/:workId" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <QuizPage />
            </motion.div>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <ProfilePage />
            </motion.div>
          } 
        />
        <Route 
          path="/profile/:userId" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <ProfilePage />
            </motion.div>
          } 
        />
        <Route 
          path="/auth" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <AuthPage />
            </motion.div>
          } 
        />
        <Route 
          path="/auth/callback" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <AuthCallback />
            </motion.div>
          } 
        />
        <Route 
          path="/leaderboard" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <LeaderboardPage />
            </motion.div>
          } 
        />
        <Route 
          path="/compare" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <ComparePage />
            </motion.div>
          } 
        />
        <Route 
          path="/explore" 
          element={
            <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={pageTransition}>
              <ExplorePage />
            </motion.div>
          } 
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <HashRouter>
      <LanguageProvider>
        <AuthProvider>
          <AnimatedRoutes />
        </AuthProvider>
      </LanguageProvider>
    </HashRouter>
  );
}

export default App;