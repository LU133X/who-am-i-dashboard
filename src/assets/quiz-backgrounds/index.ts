export type CategoryKey = "anime" | "movies" | "series" | "books";

export const categoryBackgrounds: Record<CategoryKey, string[]> = {
  anime: [
    "/images/anime-bg-1.jpg",
    "/images/anime-bg-2.jpg",
    "/images/anime-bg-3.jpg",
    "/images/anime-bg-4.jpg",
    "/images/anime-bg-5.jpg",
  ],
  movies: [
    "/images/movies-bg-1.jpg",
    "/images/movies-bg-2.jpg",
    "/images/movies-bg-3.jpg",
    "/images/movies-bg-4.jpg",
    "/images/movies-bg-5.jpg",
  ],
  series: [
    "/images/series-bg-1.jpg",
    "/images/series-bg-2.jpg",
    "/images/series-bg-3.jpg",
    "/images/series-bg-4.jpg",
    "/images/series-bg-5.jpg",
  ],
  books: [
    "/images/books-bg-1.jpg",
    "/images/books-bg-2.jpg",
    "/images/books-bg-3.jpg",
    "/images/books-bg-4.jpg",
    "/images/books-bg-5.jpg",
  ],
};

export function getRandomCategoryBackground(category: CategoryKey): string | null {
  const backgrounds = categoryBackgrounds[category] ?? [];
  if (backgrounds.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * backgrounds.length);
  return backgrounds[randomIndex];
}