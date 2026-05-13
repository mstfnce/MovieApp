import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import MovieList from "../components/MovieList";
import { TMDB_API_URL, TMDB_LANGUAGE, requireTmdbApiKey } from "../config/tmdb";

const page = 1;

const SimilarMovies = ({ movieId }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovies() {
      try {
        const apiKey = requireTmdbApiKey();
        const response = await fetch(
          `${TMDB_API_URL}/movie/${movieId}/similar?api_key=${apiKey}&page=${page}&language=${TMDB_LANGUAGE}`,
        );

        if (!response.ok) {
          throw new Error("Hata oluştu");
        }

        const data = await response.json();

        if (data.results) {
          setMovies(data.results);
        }
        setError("");
      } catch (error) {
        setError(error.message);
      }

      setLoading(false);
    }

    getMovies();
  }, [movieId]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return <MovieList movies={movies} title="Benzer Filmler" />;
};

export default SimilarMovies;
