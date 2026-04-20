export type Category = 'anime' | 'movies' | 'series' | 'books';

export interface Work {
  name: string;
  icon: string;
  desc: string;
  tagline: string;
  color: string;
}

export interface PortalData {
  icon: string;
  title: string;
  desc: string;
  works: Work[];
}

export interface ThemeConfig {
  primary: string;
  glow: string;
  glowStrong: string;
  gradientStart: string;
  gradientEnd: string;
  accent: string;
  bgImage: string;
  animationSpeed: number;
  particleCount: number;
  mood: string;
}

// Images will be set dynamically after import
export const themeConfig: Record<Category, ThemeConfig> = {
  anime: {
    primary: '#FF3366',
    glow: 'rgba(255, 51, 102, 0.5)',
    glowStrong: 'rgba(255, 51, 102, 0.8)',
    gradientStart: '#FF3366',
    gradientEnd: '#FF6B35',
    accent: '#FFD700',
    bgImage: '', // will be set
    animationSpeed: 0.3,
    particleCount: 40,
    mood: 'energy',
  },
  movies: {
    primary: '#00D4FF',
    glow: 'rgba(0, 212, 255, 0.5)',
    glowStrong: 'rgba(0, 212, 255, 0.8)',
    gradientStart: '#00D4FF',
    gradientEnd: '#0077FF',
    accent: '#FFFFFF',
    bgImage: '',
    animationSpeed: 0.5,
    particleCount: 20,
    mood: 'cinematic',
  },
  series: {
    primary: '#9C27B0',
    glow: 'rgba(156, 39, 176, 0.5)',
    glowStrong: 'rgba(156, 39, 176, 0.8)',
    gradientStart: '#9C27B0',
    gradientEnd: '#E91E63',
    accent: '#FFD700',
    bgImage: '',
    animationSpeed: 0.4,
    particleCount: 30,
    mood: 'neon',
  },
  books: {
    primary: '#CDA45E',
    glow: 'rgba(205, 164, 94, 0.4)',
    glowStrong: 'rgba(205, 164, 94, 0.7)',
    gradientStart: '#CDA45E',
    gradientEnd: '#8B691B',
    accent: '#F5E6C8',
    bgImage: '',
    animationSpeed: 0.7,
    particleCount: 15,
    mood: 'warm',
  },
};

export const worksData: Record<Category, PortalData> = {
  anime: {
    icon: '🎌',
    title: 'بوابة الأنمي',
    desc: '⚡ طاقة لا تنتهي — اختر عالمك',
    works: [
      { name: 'Attack on Titan', icon: '🗡️', desc: 'معركة البشر ضد العمالقة — من تكون في هذا العالم القاسي؟', tagline: 'التضحية... أم الحرية؟', color: '#e63946' },
      { name: 'Death Note', icon: '📓', desc: 'دفتر الموت وقوة الآلهة — هل أنت Light أم L؟', tagline: 'العدالة... لها ثمن', color: '#6c3082' },
      { name: 'Naruto', icon: '🍥', desc: 'طريق النينجا — أي شخصية تشبهك في عالم الشينوبي؟', tagline: 'هذا هو طريقي...', color: '#ff6b35' },
      { name: 'Jujutsu Kaisen', icon: '🔮', desc: 'السحرة واللعنة — من تكون في عالم السحر الأسود؟', tagline: 'القوة... أم اللعنة؟', color: '#4a0e78' },
      { name: 'Fullmetal Alchemist', icon: '⚙️', desc: 'التضحية من أجل الحقيقة — أي الخيميائيين أنت؟', tagline: 'التعادل المكافئ', color: '#d4a017' },
    ]
  },
  movies: {
    icon: '🎬',
    title: 'بوابة السينما',
    desc: '🎭 دراما وإثارة — اختر فيلمك',
    works: [
      { name: 'Harry Potter', icon: '⚡', desc: 'عالم السحر — أي منزل تنتمي إليه حقاً؟', tagline: 'السحر... في داخلك', color: '#1a1a6c' },
      { name: 'The Matrix', icon: '💊', desc: 'الحقيقة أم الوهم — هل تختار الحبة الحمراء؟', tagline: 'ما هو الحقيقي؟', color: '#00ff41' },
      { name: 'Fast & Furious', icon: '🏎️', desc: 'السرعة والعائلة — أي شخصية تناسبك؟', tagline: 'العائلة... فوق كل شيء', color: '#ff4500' },
      { name: 'The Dark Knight', icon: '🦇', desc: 'العدالة والفوضى — هل أنت Batman أم Joker؟', tagline: 'البطل الذي نحتاجه', color: '#1c1c2e' },
      { name: 'Fight Club', icon: '🧼', desc: 'قواعد النزال الأول — من تكون في عالم الفوضى؟', tagline: 'لا تتحدث عنه...', color: '#8b0000' },
    ]
  },
  series: {
    icon: '📺',
    title: 'بوابة المسلسلات',
    desc: '🌙 قصص لا تنسى — اختر مسلسلك',
    works: [
      { name: 'Game of Thrones', icon: '🐉', desc: 'الصراع على العرش — أي بيت تنتمي إليه؟', tagline: 'الشتاء قادم...', color: '#8b0000' },
      { name: 'Breaking Bad', icon: '🧪', desc: 'من المعلم إلى هايزنبيرغ — من أنت حقاً؟', tagline: 'أنا الخطر', color: '#228b22' },
      { name: 'Stranger Things', icon: '🔦', desc: 'العالم المقلوب — أي الشخصيات تشبهك؟', tagline: 'العالم المقلوب', color: '#ff1744' },
      { name: 'Friends', icon: '☕', desc: 'الصداقة والضحك — من أنت في المجموعة؟', tagline: 'سأكون هناك من أجلك', color: '#ff9800' },
      { name: 'The Office', icon: '📎', desc: 'المكتب والكوميديا — أي شخصية تناسبك؟', tagline: 'هذا ما قالت', color: '#607d8b' },
    ]
  },
  books: {
    icon: '📚',
    title: 'بوابة الكتب',
    desc: '📖 هدوء وحكمة — اختر كتابك',
    works: [
      { name: '1984', icon: '👁️', desc: 'عالم المراقبة الشاملة — من أنت في رواية أورويل؟', tagline: 'الأخ الأكبر يراقبك', color: '#37474f' },
      { name: 'The Witcher', icon: '🐺', desc: 'صائد الوحوش — هل أنت Geralt أم Yennefer؟', tagline: 'الشر... أقل شراً', color: '#455a64' },
      { name: 'Pride and Prejudice', icon: '💌', desc: 'الرومانسية والطبقة — أي شخصية تشبهك؟', tagline: 'الكبرياء... والتحامل', color: '#d4a574' },
      { name: 'The Hobbit', icon: '🏔️', desc: 'الرحلة العظيمة — من أنت في الأرض الوسطى؟', tagline: 'مغامرة غير متوقعة', color: '#2e7d32' },
      { name: 'The Silent Patient', icon: '🎨', desc: 'الغموض والصمت — أي شخصية تناسبك؟', tagline: 'الصمت... يخفي أسراراً', color: '#263238' },
    ]
  }
};

export const portalCards = [
  { id: 'anime' as Category, icon: '🎌', title: 'الأنمي', subtitle: 'طاقة • قتال • مغامرة' },
  { id: 'movies' as Category, icon: '🎬', title: 'السينما', subtitle: 'دراما • إثارة • عمق' },
  { id: 'series' as Category, icon: '📺', title: 'المسلسلات', subtitle: 'غموض • تشويق • حكايات' },
  { id: 'books' as Category, icon: '📚', title: 'الكتب', subtitle: 'حكمة • تأمل • هدوء' },
];
