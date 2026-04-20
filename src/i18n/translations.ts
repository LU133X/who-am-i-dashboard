import type { Language } from "../types/domain";

interface TranslationTree {
  brand: string;
  nav: {
    home: string;
    profile: string;
    leaderboard: string;
    compare: string;
    auth: string;
  };
  home: {
    title: string;
    subtitle: string;
    cta: string;
  };
  profile: {
    title: string;
    subtitle: string;
  };
  portal: {
    chooseWork: string;
    backToWorlds: string;
  };
  quiz: {
    question: string;
    of: string;
    loading: string;
    resultReady: string;
    share: string;
    retake: string;
  };
  auth: {
    signIn: string;
    signUp: string;
    email: string;
    password: string;
    submit: string;
  };
  leaderboard: {
    title: string;
    rank: string;
    user: string;
    score: string;
  };
  compare: {
    title: string;
    selectUser: string;
    vs: string;
  };
  footer: {
    copyright: string;
    designedBy: string;
  };
  result: {
    yourCharacter: string;
    matchScore: string;
    description: string;
  };
}

export const translations: Record<Language, TranslationTree> = {
  en: {
    brand: "Who Am I",
    nav: {
      home: "Worlds",
      profile: "Identity Mirror",
      leaderboard: "Depth Board",
      compare: "Compare",
      auth: "Sign in",
    },
    home: {
      title: "Identity Exploration Engine",
      subtitle: "Every choice reveals your narrative pattern.",
      cta: "Start a portal",
    },
    profile: {
      title: "Mirror of Self",
      subtitle: "Track your identity evolution through behavior.",
    },
    portal: {
      chooseWork: "Choose a work to begin your journey",
      backToWorlds: "Back to Worlds",
    },
    quiz: {
      question: "Question",
      of: "of",
      loading: "Analyzing your pattern...",
      resultReady: "Your identity pattern is ready",
      share: "Share Result",
      retake: "Retake Quiz",
    },
    auth: {
      signIn: "Sign In",
      signUp: "Sign Up",
      email: "Email",
      password: "Password",
      submit: "Continue",
    },
    leaderboard: {
      title: "Depth Leaderboard",
      rank: "Rank",
      user: "User",
      score: "Depth Score",
    },
    compare: {
      title: "Identity Comparison",
      selectUser: "Select a user to compare",
      vs: "vs",
    },
    footer: {
      copyright: "© 2026 Who Am I. All rights reserved.",
      designedBy: "Designed & Developed by LU13X",
    },
    result: {
      yourCharacter: "Your Character",
      matchScore: "Match Score",
      description: "Description",
    },
  },
  ar: {
    brand: "من أنا",
    nav: {
      home: "العوالم",
      profile: "مرآة الهوية",
      leaderboard: "لوحة العمق",
      compare: "مقارنة",
      auth: "تسجيل الدخول",
    },
    home: {
      title: "محرك استكشاف الهوية",
      subtitle: "كل اختيار يكشف نمطا من شخصيتك.",
      cta: "ابدأ بوابة",
    },
    profile: {
      title: "مرآة الذات",
      subtitle: "تتبع تطور هويتك من خلال سلوكك.",
    },
    portal: {
      chooseWork: "اختر عملاً لبدء رحلتك",
      backToWorlds: "العودة للعوالم",
    },
    quiz: {
      question: "سؤال",
      of: "من",
      loading: "جاري تحليل نمطك...",
      resultReady: "نمط هويتك جاهز",
      share: "مشاركة النتيجة",
      retake: "إعادة الاختبار",
    },
    auth: {
      signIn: "تسجيل الدخول",
      signUp: "إنشاء حساب",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      submit: "متابعة",
    },
    leaderboard: {
      title: "لوحة العمق",
      rank: "الترتيب",
      user: "المستخدم",
      score: "درجة العمق",
    },
    compare: {
      title: "مقارنة الهويات",
      selectUser: "اختر مستخدماً للمقارنة",
      vs: "ضد",
    },
    footer: {
      copyright: "© ٢٠٢٦ من أنا. جميع الحقوق محفوظة.",
      designedBy: "صمم وطور بواسطة LU13X",
    },
    result: {
      yourCharacter: "شخصيتك",
      matchScore: "نسبة التطابق",
      description: "الوصف",
    },
  },
};