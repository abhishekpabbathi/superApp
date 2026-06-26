import { useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import useMovies from "../../hooks/useMovies";
import "./Movies.css";

export default function Movies() {
  const { user } = useStore();

  const {
    movieSections,
    loading,
    error,
  } = useMovies();

  const [selectedMovie, setSelectedMovie] =
    useState(null);

  const avatar = useMemo(() => {
    const seed =
      user?.username ||
      user?.email ||
      "vinay060";

    return `https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}`;
  }, [user]);

  return (
    <main className="super-movies-page">

      <header className="super-movies-header">

        <h1>Super App</h1>

        <img
          src={avatar}
          alt="profile"
        />

      </header>

      <section className="super-movies-body">

        <h2>
          Entertainment according to your choice
        </h2>

        {loading && (
          <h3>
            Loading movies...
          </h3>
        )}

        {error && (
          <h3>{error}</h3>
        )}

        {!loading &&
          !error &&
          movieSections.map((section) => (

            <section
              key={section.title}
              className="super-section"
            >

              <h3>
                {section.title}
              </h3>

              <div className="super-movie-row">

                {section.movies.map((movie) => (

                  <button
                    key={movie.id}
                    className="super-movie-card"
                    aria-label={movie.title}
                    onClick={() =>
                      setSelectedMovie(movie)
                    }
                  >

                    <img
                      src={movie.image}
                      alt={movie.title}
                      loading="lazy"
                    />

                  </button>

                ))}

              </div>

            </section>

          ))}

      </section>

      {selectedMovie && (

        <div
          className="super-modal-backdrop"
          onClick={() =>
            setSelectedMovie(null)
          }
        >

          <article
            className="super-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="super-modal-close"
              onClick={() =>
                setSelectedMovie(null)
              }
            >
              ×
            </button>

            <img
              src={
                selectedMovie.poster ||
                selectedMovie.image
              }
              alt={selectedMovie.title}
            />

            <div>
                              <h2>
                {selectedMovie.title}
              </h2>

              <p>
                <strong>Year:</strong>{" "}
                {selectedMovie.year}
              </p>

              <p>
                <strong>Rating:</strong>{" "}
                {selectedMovie.rating}/10
              </p>

              <p>
                {selectedMovie.plot}
              </p>

            </div>

          </article>

        </div>

      )}

    </main>
  );
}