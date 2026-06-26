const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

const CATEGORY_MAP = {
  Action: 28,
  Thriller: 53,
  Horror: 27,
};

export async function getMoviesByCategory(categoryName) {
  const genreId = CATEGORY_MAP[categoryName];

  if (!genreId) return [];

  const response = await fetch(
    `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreId}&sort_by=popularity.desc&page=1`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data = await response.json();

  return data.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    image: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
    poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
    year: movie.release_date?.slice(0, 4) || "N/A",
    rating: movie.vote_average,
    plot: movie.overview,
  }));
}

export async function getMoviesByCategories(categories) {
  const results = await Promise.all(
    categories.map(async (category) => ({
      title: category,
      movies: await getMoviesByCategory(category),
    }))
  );

  return results;
}
