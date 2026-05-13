export const TMDB_API_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_URL = "https://image.tmdb.org/t/p/original";
export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
export const TMDB_LANGUAGE = "tr-TR";

export function requireTmdbApiKey() {
  if (!TMDB_API_KEY) {
    throw new Error("TMDB API key bulunamadi. .env dosyasina VITE_TMDB_API_KEY ekleyin.");
  }

  return TMDB_API_KEY;
}
