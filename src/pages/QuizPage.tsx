import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from '../components/AppShell';
import { ShareResultButton } from '../components/ShareResultButton';
import { AnimatePresence, motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";

import { WhoAmIEngine } from "../engine/WhoAmIEngine";
import { HarryPotterEngine, type HarryPotterWorkData } from "../engine/HarryPotterEngine";
import { animeWorks } from "../data/animeWorks";
import { moviesWorks } from "../data/moviesWorks";
import { seriesWorks } from "../data/seriesworks";
import { booksWorks } from "../data/booksWorks";
import { harryPotterWork } from "../data/harryPotter";
import { bgImages } from "../assets/images";
import type { WorkData } from "../engine/WhoAmIEngine";
import { useAuth } from '../contexts/AuthContext';
import { useIdentity } from '../hooks/useIdentity';
import { saveResult, saveAnswers } from '../services/storage';
import type { Category } from '../types/domain';

type Answer = {
  questionId: number;
  text: string;
  selectedOption: string;
  optionIndex: number;
  traits: Record<string, number>;
  timestamp: number;
};

type QuizResult = {
  character?: { name?: string; image?: string | null };
  description?: string;
  score?: number;
};

type SaveStatus = 'idle' | 'saving' | 'success' | 'error';

const whisperPool = [
  "The world listens in silence.",
  "Your signal is becoming clear.",
  "A hidden pattern is taking form.",
  "Do not answer. Reveal.",
  "One more gate before the truth.",
];

const paletteByPhase = [
  "from-indigo-500/20 via-cyan-400/10 to-slate-950",
  "from-violet-500/20 via-fuchsia-400/10 to-slate-950",
  "from-amber-400/20 via-rose-500/10 to-slate-950",
  "from-sky-400/20 via-purple-500/10 to-slate-950",
];

const cinematicText = {
  portalNotFound: "Portal not found",
  questionNotFound: "Question not found",
  fallbackQuestionWhisper: "A moment of truth",
  resultLoading: "Signal locked. Identity emerging.",
  fallbackDescription: "Your choices formed a singular identity.",
};

const timings = {
  intro: 1650,
  revealQuestion: 280,
  revealChoices: 860,
  answerTransition: 760,
  resultIdentity: 900,
  resultEcho: 1750,
  resultScore: 2500,
};

const normalizeId = (value: string) =>
  value.trim().toLowerCase().replace(/[\s_]+/g, '-');

const findWork = (workId: string): WorkData | HarryPotterWorkData | undefined => {
  const cleanWorkId = normalizeId(workId || "");
  
  console.log('🔍 [QuizPage] Looking for workId:', workId);
  console.log('🔍 [QuizPage] Cleaned workId:', cleanWorkId);
  
  if (!cleanWorkId) {
    console.error('❌ workId is empty');
    return undefined;
  }
  
  if (cleanWorkId === "harry-potter") {
    return harryPotterWork;
  }
  
  const allWorks = [...animeWorks, ...moviesWorks, ...seriesWorks, ...booksWorks];
  
  console.log('📚 [QuizPage] Available workIds:', allWorks.map(w => w.workId));
  
  const foundWork = allWorks.find((w: WorkData) => {
    const normalized = normalizeId(w.workId);
    console.log(`   Comparing: "${normalized}" === "${cleanWorkId}"?`, normalized === cleanWorkId);
    return normalized === cleanWorkId;
  });
  
  if (foundWork) {
    console.log(`✅ [QuizPage] Work found: ${foundWork.title}`);
  } else {
    console.error(`❌ [QuizPage] Work not found for ID: "${cleanWorkId}"`);
  }
  
  return foundWork;
};

type ToastProps = {
  status: SaveStatus;
  onClose: () => void;
};

function Toast({ status, onClose }: ToastProps) {
  useEffect(() => {
    if (status === 'success' || status === 'error') {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [status, onClose]);

  if (status === 'idle' || status === 'saving') return null;

  const isSuccess = status === 'success';
  const icon = isSuccess ? '✨' : '⚠️';
  const message = isSuccess
    ? 'Your identity has been saved! ✨'
    : 'Failed to save your result. Please try again.';
  const colorClass = isSuccess
    ? 'border-[#c9a53b]/40 bg-black/80'
    : 'border-red-500/40 bg-black/80';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed left-1/2 top-8 z-[100] -translate-x-1/2"
        role="alert"
        aria-live="polite"
      >
        <div
          className={`relative flex items-center gap-4 border ${colorClass} px-6 py-4 backdrop-blur-xl`}
          style={{
            boxShadow: isSuccess
              ? '0 0 40px rgba(201,165,59,0.3)'
              : '0 0 40px rgba(239,68,68,0.3)',
          }}
        >
          <span className="text-2xl" aria-hidden="true">
            {icon}
          </span>
          <p className="text-sm text-white/90 md:text-base">{message}</p>
          <button
            type="button"
            onClick={onClose}
            className="ml-4 text-white/60 transition-colors hover:text-white"
            aria-label="Close notification"
          >
            <span className="text-xl">×</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function QuizPage() {
  const { workId } = useParams<{ workId: string }>();
  const navigate = useNavigate();

  const [work, setWork] = useState<WorkData | HarryPotterWorkData | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [numericAnswers, setNumericAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [responseTimes, setResponseTimes] = useState<number[]>([]);
  const [showChoices, setShowChoices] = useState(false);
  const [revealQuestion, setRevealQuestion] = useState(false);
  const [resultPhase, setResultPhase] = useState<"eclipse" | "identity" | "echo" | "score">(
    "eclipse"
  );
  const [innerVoice, setInnerVoice] = useState(whisperPool[0]);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');

  const quizStartedAtRef = useRef<number>(Date.now());
  const questionStartedAtRef = useRef<number>(Date.now());
  const resultCardRef = useRef<HTMLDivElement>(null);

  const { user } = useAuth();
  const { identity, updateIdentity } = useIdentity();

  const characterImageSrc = useMemo(() => {
    if (!result?.character?.name) return null;
    if (result.character.image) return result.character.image;
    const slug = result.character.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return `${import.meta.env.BASE_URL}images/characters/${slug}.jpg`;
  }, [result]);

  useEffect(() => {
    const loadWork = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const foundWork = findWork(workId || "");
      
      if (foundWork) {
        setWork(foundWork);
      } else {
        console.warn(`Work not found for ID: "${workId}", redirecting to home`);
        setTimeout(() => navigate('/'), 100);
      }
      
      setLoading(false);
    };
    
    loadWork();
  }, [workId, navigate]);

  const question = work?.questions[currentQuestion];
  const questionKey = question?.id ?? currentQuestion;
  const questionWhisper = whisperPool[currentQuestion % whisperPool.length] ?? cinematicText.fallbackQuestionWhisper;

  const progressRatio = useMemo(() => {
    if (!work?.questions.length) return 0;
    return currentQuestion / work.questions.length;
  }, [currentQuestion, work?.questions.length]);

  const progressPercent = useMemo(() => {
    if (!work?.questions.length) return 0;
    return ((currentQuestion + 1) / work.questions.length) * 100;
  }, [currentQuestion, work?.questions.length]);

  const backgroundImage = useMemo(() => {
  if (!work) return bgImages.portal;
  const workImage = `${import.meta.env.BASE_URL}images/works/${work.workId}.jpg`;
  return workImage;
}, [work]);

  const phaseClass = useMemo(
    () => paletteByPhase[currentQuestion % paletteByPhase.length],
    [currentQuestion]
  );

  const environmentStyle = useMemo(() => {
    if (isFinished) {
      return {
        filter: "brightness(0.33) saturate(1.15) contrast(1.2)",
        transform: "scale(1.08)",
      };
    }

    return {
      filter: `brightness(${0.4 - progressRatio * 0.05}) saturate(${1.04 + progressRatio * 0.16}) contrast(${1.06 + progressRatio * 0.08})`,
      transform: `scale(${1.04 + progressRatio * 0.02})`,
    };
  }, [isFinished, progressRatio]);

  useEffect(() => {
    setCurrentQuestion(0);
    setAnswers([]);
    setNumericAnswers([]);
    setSelectedAnswer(null);
    setIsTransitioning(false);
    setIsFinished(false);
    setResult(null);
    setShowIntro(true);
    setResponseTimes([]);
    setShowChoices(false);
    setRevealQuestion(false);
    setResultPhase("eclipse");
    setInnerVoice(whisperPool[0]);
    setSaveStatus('idle');

    quizStartedAtRef.current = Date.now();
    questionStartedAtRef.current = Date.now();

    const timer = window.setTimeout(() => setShowIntro(false), timings.intro);
    return () => window.clearTimeout(timer);
  }, [workId]);

  useEffect(() => {
    if (showIntro) return;

    setShowChoices(false);
    setRevealQuestion(false);
    questionStartedAtRef.current = Date.now();

    const questionTimer = window.setTimeout(() => setRevealQuestion(true), timings.revealQuestion);
    const choiceTimer = window.setTimeout(() => setShowChoices(true), timings.revealChoices);

    return () => {
      window.clearTimeout(questionTimer);
      window.clearTimeout(choiceTimer);
    };
  }, [currentQuestion, showIntro]);

  useEffect(() => {
    if (!isFinished) return;

    setResultPhase("eclipse");
    const t1 = window.setTimeout(() => setResultPhase("identity"), timings.resultIdentity);
    const t2 = window.setTimeout(() => setResultPhase("echo"), timings.resultEcho);
    const t3 = window.setTimeout(() => setResultPhase("score"), timings.resultScore);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isFinished]);

  useEffect(() => {
    const avgTime =
      responseTimes.length > 0
        ? responseTimes.reduce((acc, value) => acc + value, 0) / responseTimes.length
        : 0;

    if (selectedAnswer !== null && avgTime > 6000) {
      setInnerVoice("You paused long enough to hear yourself.");
      return;
    }

    if (progressRatio > 0.8) {
      setInnerVoice("The final shape is almost visible.");
      return;
    }

    if (progressRatio > 0.45) {
      setInnerVoice("You are no longer choosing at random.");
      return;
    }

    setInnerVoice(whisperPool[currentQuestion % whisperPool.length]);
  }, [currentQuestion, progressRatio, responseTimes, selectedAnswer]);

  const handleSelectAnswer = useCallback(
    (optionIndex: number) => {
      if (!question || isTransitioning || !work) return;

      const selectedOptionData = question.options[optionIndex];
      if (!selectedOptionData) return;

      const answeredAt = Date.now();
      const currentResponseTime = answeredAt - questionStartedAtRef.current;

      setSelectedAnswer(optionIndex);
      setIsTransitioning(true);

      const answerEntry: Answer = {
        questionId: question.id ?? currentQuestion,
        text: question.text,
        selectedOption: selectedOptionData.text,
        optionIndex,
        traits: selectedOptionData.traits || {},
        timestamp: answeredAt,
      };

      window.setTimeout(() => {
        const answersList = [...answers, answerEntry];
        const numericAnswersList = [...numericAnswers, optionIndex];
        const responseTimesList = [...responseTimes, currentResponseTime];

        setAnswers(answersList);
        setNumericAnswers(numericAnswersList);
        setResponseTimes(responseTimesList);

        if (currentQuestion + 1 >= work.questions.length) {
          if (work.workId === 'harry_potter') {
            try {
              const engine = new HarryPotterEngine();
              
              console.log('🔍 Harry Potter Quiz - Analyzing answers:', numericAnswersList);
              console.log('🔍 Work data:', work);
              
              const analysisResult = engine.analyze(numericAnswersList, work as HarryPotterWorkData);
              
              console.log('✅ Analysis result:', analysisResult);
              
              const finalResult: QuizResult = {
                character: {
                  name: analysisResult.primary.name,
                  image: null,
                },
                description: analysisResult.primary.description,
                score: Math.round(analysisResult.primary.matchPercentage)
              };
              
              console.log('✅ Final formatted result:', finalResult);
              
              setResult(finalResult);
              setIsFinished(true);

              if (user) {
                setSaveStatus('saving');
                const category = 'books' as Category;
                
                Promise.all([
                  saveResult(finalResult as any, user.id, work.workId, category),
                  saveAnswers(user.id, work.workId, answersList),
                  updateIdentity({
                    archetype: analysisResult.primary.name,
                    matchPercentage: Math.round(analysisResult.primary.matchPercentage),
                    lastWorld: work.title,
                    worldsExplored: (identity?.worldsExplored ?? 0) + 1,
                  })
                ])
                  .then(() => {
                    setSaveStatus('success');
                  })
                  .catch((error) => {
                    console.error('Error saving result:', error);
                    setSaveStatus('error');
                  });
              }
            } catch (error) {
              console.error('❌ Error in Harry Potter engine:', error);
              
              setResult({
                character: { name: "Gryffindor" },
                description: "There was an error analyzing your results.",
                score: 0
              });
              setIsFinished(true);
            }
          } else {
            const meta = {
              totalQuestions: work.questions.length,
              completedAt: Date.now(),
              startedAt: quizStartedAtRef.current,
              category: work.category || 'general',
              workId: work.workId,
              title: work.title,
              responseTimes: responseTimesList,
            };

            const engine = new WhoAmIEngine(work as WorkData, { temperature: 1.2 });
            const finalResult = engine.runQuiz(answersList, meta);
            setResult(finalResult);
            setIsFinished(true);

            if (user) {
              setSaveStatus('saving');
              const category = work.category as Category;
              
              Promise.all([
                saveResult(finalResult as any, user.id, work.workId, category),
                saveAnswers(user.id, work.workId, answersList),
                updateIdentity({
                  archetype: finalResult.archetype || finalResult.character.archetype,
                  matchPercentage: Math.round(finalResult.matchPercent ?? finalResult.score ?? 0),
                  lastWorld: work.title,
                  worldsExplored: (identity?.worldsExplored ?? 0) + 1,
                })
              ])
                .then(() => {
                  setSaveStatus('success');
                })
                .catch((error) => {
                  console.error('Error saving result:', error);
                  setSaveStatus('error');
                });
            }
          }
        } else {
          setCurrentQuestion((prev) => prev + 1);
          setSelectedAnswer(null);
        }

        setIsTransitioning(false);
      }, timings.answerTransition);
    },
    [answers, numericAnswers, currentQuestion, isTransitioning, question, responseTimes, work, user, updateIdentity, identity?.worldsExplored]
  );

  const handleCloseToast = useCallback(() => {
    setSaveStatus('idle');
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          Loading portal...
        </p>
      </div>
    );
  }

  if (!work) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          {cinematicText.portalNotFound}
        </p>
      </div>
    );
  }

  if (!question && !isFinished) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          {cinematicText.questionNotFound}
        </p>
      </div>
    );
  }

  return (
    <AppShell>
      <Toast status={saveStatus} onClose={handleCloseToast} />
      <div className="relative min-h-screen overflow-hidden bg-black text-white">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})`, ...environmentStyle }}
          animate={{
            opacity: isTransitioning ? 0.9 : 1,
            scale: isFinished ? 1.08 : 1.04 + progressRatio * 0.02,
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />

        <div className={`absolute inset-0 bg-gradient-to-b ${phaseClass}`} />
        <div className="absolute inset-0 bg-black/55" />

        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: 0.35 + progressRatio * 0.35 }}
          transition={{ duration: 0.9 }}
        >
          <div className="absolute left-1/2 top-1/2 h-[65vmax] w-[65vmax] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[48vmax] w-[48vmax] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
            animate={{ scale: [0.98, 1.02, 0.98], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {showIntro ? (
            <motion.div
              key="intro"
              className="absolute inset-0 z-40 flex items-center justify-center bg-black"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.9 } }}
            >
              <motion.div
                className="px-6 text-center"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <p className="mb-3 text-[10px] uppercase tracking-[0.38em] text-white/35">Entering</p>
                <h1 className="text-3xl font-light tracking-wide md:text-5xl">{work.title}</h1>
                <p className="mt-4 text-xs uppercase tracking-[0.28em] text-white/45">
                  Keep one answer. Leave one echo.
                </p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div key="quiz" className="relative z-10 min-h-screen">
              {!isFinished && (
                <div className="pointer-events-none absolute left-0 right-0 top-5 mx-auto flex max-w-5xl items-center justify-between px-6 md:px-10">
                  <motion.p
                    key={innerVoice}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] uppercase tracking-[0.34em] text-white/45 md:text-xs"
                  >
                    {innerVoice}
                  </motion.p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 md:text-xs">
                    {currentQuestion + 1} / {work.questions.length}
                  </p>
                </div>
              )}

              {!isFinished && question && (
                <div className="relative flex min-h-screen flex-col items-center justify-center px-6 pb-12 pt-20 md:px-10">
                  <div className="mb-10 w-full max-w-4xl">
                    <div className="h-px w-full bg-white/15">
                      <motion.div
                        className="h-full bg-white"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.section
                      key={questionKey}
                      className="w-full max-w-4xl text-center"
                      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                      animate={{
                        opacity: isTransitioning ? 0 : 1,
                        y: isTransitioning ? -14 : 0,
                        filter: isTransitioning ? "blur(6px)" : "blur(0px)",
                      }}
                      exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                    >
                      <p className="mb-4 text-[10px] uppercase tracking-[0.42em] text-white/35 md:text-xs">
                        {questionWhisper}
                      </p>

                      <AnimatePresence mode="wait">
                        {revealQuestion && (
                          <motion.h2
                            key={`${questionKey}-text`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.45 }}
                            className="mx-auto max-w-3xl text-2xl font-light leading-relaxed md:text-4xl"
                          >
                            {question.text}
                          </motion.h2>
                        )}
                      </AnimatePresence>
                    </motion.section>
                  </AnimatePresence>

                  <div className="mt-12 grid w-full max-w-5xl grid-cols-1 gap-3 md:grid-cols-2">
                    <AnimatePresence>
                      {showChoices &&
                        !isTransitioning &&
                        question.options.map((option, index) => {
                          const isActive = selectedAnswer === index;

                          return (
                            <motion.button
                              key={`${questionKey}-${index}`}
                              type="button"
                              aria-disabled={isTransitioning}
                              disabled={isTransitioning}
                              onClick={() => handleSelectAnswer(index)}
                              className="group relative overflow-hidden border border-white/15 bg-white/[0.02] px-5 py-6 text-left transition-colors hover:border-white/40 disabled:cursor-not-allowed disabled:opacity-70"
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.35, delay: index * 0.08 }}
                              whileHover={{ y: -2, scale: 1.005 }}
                              whileTap={{ scale: 0.995 }}
                            >
                              <motion.span
                                className="pointer-events-none absolute inset-0"
                                animate={{
                                  background: isActive
                                    ? "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2), rgba(255,255,255,0.02) 62%)"
                                    : "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08), rgba(255,255,255,0.01) 62%)",
                                }}
                                transition={{ duration: 0.35 }}
                              />
                              <div className="relative z-10 flex items-start gap-4">
                                <div className="mt-0.5 h-6 w-6 rounded-full border border-white/35 text-center text-[11px] leading-6 text-white/80">
                                  {index + 1}
                                </div>
                                <div>
                                  <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-white/35">
                                    Gate {index + 1}
                                  </p>
                                  <p className="text-sm leading-relaxed text-white/90 md:text-base">
                                    {option.text}
                                  </p>
                                </div>
                              </div>
                            </motion.button>
                          );
                        })}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {isTransitioning && !isFinished && (
                <motion.div
                  className="pointer-events-none absolute inset-0 z-20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.12), rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.92) 100%)",
                  }}
                />
              )}

              {isFinished && (
                <motion.section
                  className="absolute inset-0 z-30 flex items-center justify-center px-6 py-12 md:px-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  aria-live="polite"
                >
                  {/* Cinematic Background Effects */}
                  <motion.div
                    className="pointer-events-none absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2 }}
                  >
                    {/* Outer glow ring */}
                    <motion.div
                      className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        background: 'radial-gradient(circle, rgba(201,165,59,0.15) 0%, transparent 70%)',
                      }}
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.5, 0.3],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    
                    {/* Inner pulse ring */}
                    <motion.div
                      className="absolute left-1/2 top-1/2 h-[50vmin] w-[50vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9a53b]/30"
                      animate={{
                        scale: [0.9, 1.2, 0.9],
                        opacity: [0.6, 0, 0.6],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />

                    {/* Particle effects */}
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#c9a53b]"
                        style={{
                          left: '50%',
                          top: '50%',
                        }}
                        animate={{
                          x: [0, Math.cos((i * Math.PI * 2) / 12) * 200],
                          y: [0, Math.sin((i * Math.PI * 2) / 12) * 200],
                          opacity: [0, 0.8, 0],
                          scale: [0, 1.5, 0],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: "easeOut",
                        }}
                      />
                    ))}
                  </motion.div>

                  {/* Result Card */}
                  <div ref={resultCardRef} className="relative z-10 w-full max-w-4xl">
                    <motion.div
                      className="relative overflow-hidden border border-[#c9a53b]/30 bg-black/60 px-8 py-12 backdrop-blur-xl md:px-16 md:py-20"
                      initial={{ opacity: 0, scale: 0.9, y: 30 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      style={{
                        boxShadow: '0 0 80px rgba(201,165,59,0.2), inset 0 0 80px rgba(201,165,59,0.05)',
                      }}
                    >
                      {/* Card corner accents */}
                      <div className="pointer-events-none absolute left-0 top-0 h-20 w-20 border-l-2 border-t-2 border-[#c9a53b]/60" />
                      <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 border-r-2 border-t-2 border-[#c9a53b]/60" />
                      <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-20 border-b-2 border-l-2 border-[#c9a53b]/60" />
                      <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 border-b-2 border-r-2 border-[#c9a53b]/60" />

                      {/* Animated gradient overlay */}
                      <motion.div
                        className="pointer-events-none absolute inset-0"
                        animate={{
                          background: [
                            'radial-gradient(circle at 20% 50%, rgba(201,165,59,0.1) 0%, transparent 50%)',
                            'radial-gradient(circle at 80% 50%, rgba(201,165,59,0.1) 0%, transparent 50%)',
                            'radial-gradient(circle at 20% 50%, rgba(201,165,59,0.1) 0%, transparent 50%)',
                          ],
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                      />

                      {resultPhase === "eclipse" && (
                        <motion.div
                          className="text-center"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <motion.div
                            className="mb-6 inline-block"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          >
                            <div className="h-12 w-12 rounded-full border-2 border-[#c9a53b]/30 border-t-[#c9a53b]" />
                          </motion.div>
                          <p className="bg-gradient-to-r from-white/60 via-[#c9a53b]/80 to-white/60 bg-clip-text text-xs uppercase tracking-[0.38em] text-transparent">
                            {cinematicText.resultLoading}
                          </p>
                        </motion.div>
                      )}

                      {(resultPhase === "identity" || resultPhase === "echo" || resultPhase === "score") && (
                        <div className="flex flex-col items-center text-center">
                          {/* Top label */}
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="mb-8 text-[10px] uppercase tracking-[0.4em] text-[#c9a53b]/70 md:text-xs"
                          >
                            Your Identity
                          </motion.p>

                          {/* Character Image - Hero Size */}
                          {characterImageSrc && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.7, y: 20 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="relative mb-10"
                            >
                              {/* Glow effect behind image */}
                              <motion.div
                                className="absolute inset-0 -z-10 rounded-full blur-3xl"
                                style={{
                                  background: 'radial-gradient(circle, rgba(201,165,59,0.6) 0%, transparent 70%)',
                                  width: '120%',
                                  height: '120%',
                                  left: '-10%',
                                  top: '-10%',
                                }}
                                animate={{
                                  opacity: [0.4, 0.8, 0.4],
                                  scale: [1, 1.1, 1],
                                }}
                                transition={{
                                  duration: 3,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                              />

                              {/* Multiple border rings */}
                              <div className="relative">
                                <motion.div
                                  className="absolute -inset-4 rounded-full border-2 border-[#c9a53b]/20"
                                  animate={{
                                    scale: [1, 1.05, 1],
                                    opacity: [0.3, 0.6, 0.3],
                                  }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }}
                                />
                                
                                <div 
                                  className="relative overflow-hidden rounded-full"
                                  style={{
                                    width: 280,
                                    height: 280,
                                    border: '3px solid #c9a53b',
                                    boxShadow: '0 0 60px rgba(201,165,59,0.6), inset 0 0 30px rgba(201,165,59,0.2)',
                                  }}
                                >
                                  <motion.img
                                    src={characterImageSrc}
                                    alt={result?.character?.name ?? 'Character'}
                                    className="h-full w-full object-cover"
                                    initial={{ scale: 1.2, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                    onError={(e) => {
                                      const img = e.currentTarget;
                                      img.onerror = null;
                                      img.src = `${import.meta.env.BASE_URL}placeholder.svg`;
                                    }}
                                  />
                                </div>

                                {/* Rotating ring accent */}
                                <motion.div
                                  className="absolute -inset-2 rounded-full"
                                  style={{
                                    border: '1px solid transparent',
                                    borderTopColor: '#c9a53b',
                                    borderRightColor: '#c9a53b',
                                  }}
                                  animate={{ rotate: 360 }}
                                  transition={{
                                    duration: 8,
                                    repeat: Infinity,
                                    ease: "linear",
                                  }}
                                />
                              </div>
                            </motion.div>
                          )}

                          {/* Character Name - Cinematic Typography */}
                          <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="relative mb-6 text-5xl font-light tracking-wider md:text-7xl"
                            style={{
                              textShadow: '0 0 40px rgba(201,165,59,0.5), 0 0 80px rgba(201,165,59,0.3)',
                            }}
                          >
                            <span className="bg-gradient-to-b from-white via-[#c9a53b] to-white/80 bg-clip-text text-transparent">
                              {result?.character?.name || "Unrevealed"}
                            </span>
                            
                            {/* Underline accent */}
                            <motion.div
                              className="mx-auto mt-4 h-px bg-gradient-to-r from-transparent via-[#c9a53b] to-transparent"
                              initial={{ width: 0 }}
                              animate={{ width: '60%' }}
                              transition={{ duration: 0.8, delay: 0.5 }}
                            />
                          </motion.h2>

                          {/* Description */}
                          {(resultPhase === "echo" || resultPhase === "score") && (
                            <motion.p
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.7, delay: 0.2 }}
                              className="mx-auto max-w-2xl px-4 text-base leading-relaxed text-white/80 md:text-lg"
                            >
                              {result?.description || cinematicText.fallbackDescription}
                            </motion.p>
                          )}

                          {/* Score Display */}
                          {resultPhase === "score" && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.6, delay: 0.3 }}
                              className="mt-10"
                            >
                              <div className="relative inline-block">
                                <motion.div
                                  className="absolute -inset-6 rounded-full bg-[#c9a53b]/10 blur-2xl"
                                  animate={{
                                    opacity: [0.3, 0.6, 0.3],
                                    scale: [0.9, 1.1, 0.9],
                                  }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }}
                                />
                                
                                <div className="relative rounded-full border border-[#c9a53b]/40 bg-black/40 px-10 py-4 backdrop-blur-sm">
                                  <p className="mb-1 text-[10px] uppercase tracking-[0.32em] text-[#c9a53b]/70">
                                    Match Score
                                  </p>
                                  <motion.p
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: 0.4 }}
                                    className="bg-gradient-to-b from-white to-[#c9a53b] bg-clip-text text-5xl font-light tabular-nums text-transparent md:text-6xl"
                                  >
                                    {result?.score ?? "--"}%
                                  </motion.p>
                                </div>
                              </div>

                              {/* Share Button */}
                              <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6, duration: 0.7 }}
                                className="mt-12"
                              >
                                <ShareResultButton
                                  characterName={result?.character?.name ?? 'Unrevealed'}
                                  matchPercent={result?.score ?? 0}
                                  description={result?.description}
                                  cardRef={resultCardRef}
                                />
                              </motion.div>
                            </motion.div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.section>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppShell>
  );
}