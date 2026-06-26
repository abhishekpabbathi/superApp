import { useEffect, useState } from "react";
import { getMoviesByCategories } from "../services/movieApi";
import { useStore } from "../store/useStore";

export default function useMovies() {
  const { categories } = useStore();

  const [movieSections, setMovieSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMovies();
  }, [categories]);

  async function loadMovies() {
    try {
      setLoading(true);

      const selectedCategories =
        categories?.length > 0
          ? categories.slice(0, 3)
          : ["Action", "Thriller", "Horror"];

      const data = await getMoviesByCategories(selectedCategories);

      setMovieSections(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load movies.");
    } finally {
      setLoading(false);
    }
  }

  return {
    movieSections,
    loading,
    error,
    refresh: loadMovies,
  };
}
