export interface ThemeColors {
  primary: string;
  glow: string;
  glowStrong: string;
  gradientStart: string;
  gradientEnd: string;
}

export function getThemeByCategory(category: 'anime' | 'movies' | 'series' | 'books'): ThemeColors {
  const themes = {
    anime: {
      primary: '#FF6B35',
      glow: 'rgba(255, 107, 53, 0.5)',
      glowStrong: 'rgba(255, 107, 53, 0.8)',
      gradientStart: '#FF6B35',
      gradientEnd: '#FF3366',
    },
    movies: {
      primary: '#00D4FF',
      glow: 'rgba(0, 212, 255, 0.5)',
      glowStrong: 'rgba(0, 212, 255, 0.8)',
      gradientStart: '#00D4FF',
      gradientEnd: '#0077FF',
    },
    series: {
      primary: '#9C27B0',
      glow: 'rgba(156, 39, 176, 0.5)',
      glowStrong: 'rgba(156, 39, 176, 0.8)',
      gradientStart: '#9C27B0',
      gradientEnd: '#E91E63',
    },
    books: {
      primary: '#CDA45E',
      glow: 'rgba(205, 164, 94, 0.4)',
      glowStrong: 'rgba(205, 164, 94, 0.7)',
      gradientStart: '#CDA45E',
      gradientEnd: '#8B691B',
    },
  };
  
  return themes[category];
}
