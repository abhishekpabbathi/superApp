import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";

export default function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadWeather = async () => {
    try {
      setLoading(true);
      const data = await getWeather();
      setWeather(data);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load weather");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather();

    const interval = setInterval(loadWeather, 600000); // Refresh every 10 min

    return () => clearInterval(interval);
  }, []);

  return {
    weather,
    loading,
    error,
    refresh: loadWeather,
  };
}
