const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="movie-modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>×</button>
        <img src={movie.Poster} alt={movie.Title} />
        <div>
          <h2>{movie.Title}</h2>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Runtime:</b> {movie.Runtime}</p>
          <p><b>Rating:</b> {movie.imdbRating}</p>
          <p><b>Cast:</b> {movie.Actors}</p>
          <p>{movie.Plot}</p>
        </div>
      </section>
    </div>
  );
};

export default MovieModal;
