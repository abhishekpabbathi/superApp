import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../store/useStore";
import useWeather from "../../hooks/useWeather";
import NewsWidget from "../../components/dashboard/NewsWidget";
import "./Dashboard.css";

const DEFAULT_TIMER = 5 * 3600 + 8 * 60 + 56;

export default function Dashboard() {
  const navigate = useNavigate();

  const {
    user,
    categories,
    notes,
    setNotes,
  } = useStore();

  const {
    weather,
    loading,
    error,
  } = useWeather();

  const avatar = useMemo(() => {
    const seed =
      user?.username ||
      user?.email ||
      "vinay060";

    return `https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}`;
  }, [user]);

  const chips =
    categories?.length > 0
      ? categories.slice(0, 4)
      : ["Horror", "Thriller", "Action", "Fantasy"];

  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  const [timerInput, setTimerInput] = useState({
    hours: 5,
    minutes: 9,
    seconds: 0,
  });

  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIMER);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const clock = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          clearInterval(interval);
          setRunning(false);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  const pad = (value) =>
    String(value).padStart(2, "0");

  const displayHours = Math.floor(timeLeft / 3600);

  const displayMinutes = Math.floor(
    (timeLeft % 3600) / 60
  );

  const displaySeconds = timeLeft % 60;

  const formattedDate =
    currentDateTime.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }
    );

  const formattedTime =
    currentDateTime.toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }
    );

  const weatherIcon =
    weather?.icon
      ? `https://openweathermap.org/img/wn/${weather.icon}@2x.png`
      : "";

  const weatherDescription =
    weather?.description ||
    "Weather unavailable";

  const changeTimerValue = (
    key,
    amount
  ) => {
    setTimerInput((previous) => {
      const max =
        key === "hours"
          ? 23
          : 59;

      let value =
        previous[key] + amount;

      if (value > max) value = 0;
      if (value < 0) value = max;

      return {
        ...previous,
        [key]: value,
      };
    });
  };

  const startTimer = () => {
    const totalSeconds =
      timerInput.hours * 3600 +
      timerInput.minutes * 60 +
      timerInput.seconds;

    if (totalSeconds <= 0) return;

    setTimeLeft(totalSeconds);
    setRunning(true);
  };

  return (
    <main className="master-dashboard">
      <section className="master-grid">

        <section className="master-profile">

          <img
            src={avatar}
            alt="Avatar"
            className="master-avatar"
          />

          <div className="master-profile-info">

            <p>
              {user?.name || "KK Vinay"}
            </p>

            <p>
              {user?.email ||
                "vinay090@gmail.com"}
            </p>

            <h1>
              {user?.username ||
                "vinay060"}
            </h1>

            <div className="master-chips">

              {chips.map((chip) => (
                <span key={chip}>
                  {chip}
                </span>
              ))}

            </div>

          </div>

        </section>

        <section className="master-weather">

          <div className="master-weather-top">

            <strong>
              {formattedDate}
            </strong>

            <strong>
              {formattedTime}
            </strong>

          </div>

          <div className="master-weather-bottom">

            {loading ? (
              <div className="master-weather-status">
                Loading Weather...
              </div>
            ) : error ? (
              <div className="master-weather-status">
                {error}
              </div>
            ) : (
              <>
                <div>

                  {weatherIcon ? (
                    <img
                      src={weatherIcon}
                      alt={weatherDescription}
                      className="master-weather-api-icon"
                    />
                  ) : (
                    <div className="master-weather-icon">
                      ⛈
                    </div>
                  )}

                  <p className="master-weather-condition">
                    {weatherDescription}
                  </p>

                </div>

                <div className="master-weather-middle">

                  <h2>
                    {weather
                      ? `${weather.temperature}°C`
                      : "--°C"}
                  </h2>

                  <p>
                    {weather
                      ? `${weather.pressure} mbar`
                      : "--"}
                    <br />
                    Pressure
                  </p>

                </div>

                <div>

                  <p>
                    {weather
                      ? `${weather.windSpeed} m/s`
                      : "--"}
                    <br />
                    Wind
                  </p>

                  <p>
                    {weather
                      ? `${weather.humidity}%`
                      : "--"}
                    <br />
                    Humidity
                  </p>

                </div>

              </>
            )}

          </div>

        </section>

        <section className="master-notes">

          <h2>All notes</h2>

          <textarea
            value={
              notes ||
              "This is how I am going to learn\nMERN Stack in next 3 months."
            }
            onChange={(e) =>
              setNotes(e.target.value)
            }
          />

        </section>

        <section className="master-news-area">

          <NewsWidget />

          <button
            className="master-browse"
            onClick={() =>
              navigate("/movies")
            }
          >
            Browse
          </button>

        </section>

        <section className="master-timer">

          <div className="master-ring">

            <div className="master-ring-inner">

              {pad(displayHours)}:
              {pad(displayMinutes)}:
              {pad(displaySeconds)}

            </div>

          </div>

          <div className="master-control">

            <span>Hours</span>

            <button
              onClick={() =>
                changeTimerValue(
                  "hours",
                  1
                )
              }
            >
              ▲
            </button>

            <strong>
              {pad(timerInput.hours)}
            </strong>

            <button
              onClick={() =>
                changeTimerValue(
                  "hours",
                  -1
                )
              }
            >
              ▼
            </button>

          </div>

          <div className="master-colon">:</div>

          <div className="master-control">

            <span>Minutes</span>

            <button
              onClick={() =>
                changeTimerValue(
                  "minutes",
                  1
                )
              }
            >
              ▲
            </button>

            <strong>
              {pad(timerInput.minutes)}
            </strong>

            <button
              onClick={() =>
                changeTimerValue(
                  "minutes",
                  -1
                )
              }
            >
              ▼
            </button>

          </div>

          <div className="master-colon">:</div>

 
        <div className="master-control">

            <span>Seconds</span>

            <button
              onClick={() =>
                changeTimerValue(
                  "seconds",
                  1
                )
              }
            >
              ▲
            </button>

            <strong>
              {pad(timerInput.seconds)}
            </strong>

            <button
              onClick={() =>
                changeTimerValue(
                  "seconds",
                  -1
                )
              }
            >
              ▼
            </button>

          </div>

          <button
            className="master-start"
            onClick={
              running
                ? () => setRunning(false)
                : startTimer
            }
          >
            {running ? "Pause" : "Start"}
          </button>

        </section>

      </section>

    </main>
  );
}
