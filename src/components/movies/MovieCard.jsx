const MovieCard = ({ movie, onClick }) => {
  return (
    <button className="movie-card" onClick={onClick}>
      <img src={movie.Poster} alt={movie.Title} />
      <span>{movie.Title}</span>
    </button>
  );
};

export default MovieCard;
