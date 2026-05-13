import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import SimilarMovies from "./SimilarMoviesPage";
import Actors from "../components/Actors";
import { UserContext } from "../contexts/user-context";
import {
  TMDB_API_URL,
  TMDB_IMAGE_URL,
  TMDB_LANGUAGE,
  requireTmdbApiKey,
} from "../config/tmdb";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToWatchList, watchList, removeFromWatchList } =
    useContext(UserContext);

  const isAdded = watchList?.find((i) => i.id == movie?.id);

  useEffect(() => {
    async function getMovie() {
      try {
        const apiKey = requireTmdbApiKey();
        const response = await fetch(
          `${TMDB_API_URL}/movie/${id}?api_key=${apiKey}&language=${TMDB_LANGUAGE}&append_to_response=credits`,
        );

        if (!response.ok) {
          throw new Error("Hata oluştu");
        }

        const data = await response.json();
        setMovie(data);
        setError("");
      } catch (error) {
        setError(error.message);
      }

      setLoading(false);
      window.scrollTo(0, 0);
    }

    getMovie();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <div
        className="text-white position-relative"
        style={{
          backgroundImage: `url(${TMDB_IMAGE_URL}/${movie.backdrop_path})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
        }}
      >
        <div className="img-overlay">
          <div className="container d-flex align-items-center justify-content-center min-vh-100">
            <div className="row">
              <div className="col-md-3 d-none d-lg-block">
                <img
                  src={`${TMDB_IMAGE_URL}/${movie.poster_path}`}
                  alt={movie.title}
                  className="img-fluid rounded shadow img-thumbnail"
                />
              </div>
              <div className="col-md-9">
                <h1 className="display-4">{movie.title}</h1>
                <p>
                  {movie.release_date} <i className="bi bi-dot text-white"></i>
                  <span className="text-white">
                    {movie.genres.map((genre) => genre.name).join(", ")}
                  </span>
                  <i className="bi bi-dot text-white"></i>
                  <span className="text-white">{movie.runtime} dk</span>
                </p>
                <p>
                  <span className="badge bg-warning fs-6">
                    {Math.round(movie.vote_average * 10)}%
                  </span>

                  <span className="badge bg-danger fs-6 ms-2 pointer">
                    {isAdded ? (
                      <i
                        className="bi bi-heart-fill"
                        onClick={() => removeFromWatchList(movie)}
                      ></i>
                    ) : (
                      <i
                        className="bi bi-heart"
                        onClick={() => addToWatchList(movie)}
                      ></i>
                    )}
                  </span>
                </p>

                <p className="lead">
                  <strong>Özet: </strong>{" "}
                  {movie.overview?.trim()
                    ? movie.overview
                    : "Bu film için özet bulunamadı."}
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3 align-items-start mt-3">
                  <div className="bg-dark bg-opacity-50 p-2 rounded">
                    <span className="text-white small d-block">Yapimci</span>
                    <strong className="text-white">
                      {movie.production_companies?.[0]?.name || "—"}
                    </strong>
                  </div>
                  <div className="bg-dark bg-opacity-50 p-2 rounded">
                    <span className="text-white small d-block">Yonetmen</span>
                    <strong className="text-white">
                      {movie.credits?.crew?.find(
                        (member) => member.job === "Director",
                      )?.name ||
                        movie.credits?.crew?.[0]?.name ||
                        "—"}
                    </strong>
                  </div>
                  <div className="bg-dark bg-opacity-50 p-2 rounded">
                    <span className="text-white small d-block">Senarist</span>
                    <strong className="text-white">
                      {movie.credits?.crew?.find(
                        (member) =>
                          member.job === "Writer" ||
                          member.job === "Screenplay",
                      )?.name ||
                        movie.credits?.crew?.[1]?.name ||
                        "—"}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Actors actors={movie.credits.cast} />
      <SimilarMovies movieId={id} />
    </>
  );
};

export default MovieDetails;
