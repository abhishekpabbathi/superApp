const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const WEATHER_CITY = import.meta.env.VITE_WEATHER_CITY || "Bengaluru";

const WEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function getWeather() {
  if (!WEATHER_API_KEY) {
    throw new Error("Weather API key is missing. Check your .env file.");
  }

  const weatherUrl =
    `${WEATHER_BASE_URL}?q=${encodeURIComponent(WEATHER_CITY)}` +
    `&appid=${WEATHER_API_KEY}&units=metric`;

  const weatherResponse = await fetch(weatherUrl);

  if (!weatherResponse.ok) {
    const errorData = await weatherResponse.json().catch(() => ({}));

    throw new Error(
      errorData.message || "Unable to fetch weather information."
    );
  }

  const weatherData = await weatherResponse.json();

  return {
    city: weatherData.name,
    country: weatherData.sys.country,

    temperature: Math.round(weatherData.main.temp),
    feelsLike: Math.round(weatherData.main.feels_like),
    humidity: weatherData.main.humidity,
    pressure: weatherData.main.pressure,

    windSpeed: weatherData.wind.speed,

    description: weatherData.weather[0].description,
    icon: weatherData.weather[0].icon,
    main: weatherData.weather[0].main,

    sunrise: weatherData.sys.sunrise,
    sunset: weatherData.sys.sunset,

    raw: weatherData,
  };
}
