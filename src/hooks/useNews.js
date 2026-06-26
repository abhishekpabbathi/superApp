import { useEffect, useState } from "react";
import { getTopHeadlines } from "../services/newsApi";

export default function useNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadNews = async () => {
    try {
      setLoading(true);

      const news = await getTopHeadlines();

      setArticles(news);
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.message || "Unable to load news.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();

    const interval = setInterval(loadNews, 600000);

    return () => clearInterval(interval);
  }, []);

  return {
    articles,
    loading,
    error,
    refresh: loadNews,
  };
}
