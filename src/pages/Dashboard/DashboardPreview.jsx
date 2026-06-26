import { useMemo } from "react";
import { useStore } from "../../store/useStore";
import "./DashboardPreview.css";

export default function DashboardPreview() {
  const { user, categories } = useStore();

  const chips = categories?.length
    ? categories.slice(0, 4)
    : ["Horror", "Thriller", "Action", "Fiction"];

  const avatar = useMemo(() => {
    const seed = user?.username || user?.email || "vinay060";
    return `https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}`;
  }, [user]);

  return (
    <main className="p3-page">
      <section className="p3-frame">
        <div className="p3-left">
          <section className="p3-profile-card">
            <img src={avatar} alt="profile" className="p3-avatar" />

            <div className="p3-profile-content">
              <p>{user?.name || "KK Vinay"}</p>
              <p>{user?.email || "Vinay090@gmail.com"}</p>
              <h1>{user?.username || "vinay060"}</h1>

              <div className="p3-tags">
                {chips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="p3-weather-card">
            <div className="p3-weather-head">
              <strong>2-20-2023</strong>
              <strong>07:35 PM</strong>
            </div>

            <div className="p3-weather-body">
              <div className="p3-weather-part">
                <div className="p3-cloud">☁<span>⚡</span></div>
                <p>Heavy rain</p>
              </div>

              <div className="p3-weather-part p3-border">
                <h2>24°C</h2>
                <p>♨ 1010 mbar<br />Pressure</p>
              </div>

              <div className="p3-weather-part">
                <p>〰 3.7 km/h<br />Wind</p>
                <p>♢ 83%<br />Humidity</p>
              </div>
            </div>
          </section>
        </div>

        <article className="p3-news-card">
          <div className="p3-news-img">
            <div className="p3-news-overlay">
              <h2>Want to climb Mount Everest?</h2>
              <p>2-20-2023 | 07:35 PM</p>
            </div>
          </div>

          <p className="p3-news-text">
            In the years since human beings first reached the summit of Mount
            Everest in 1953, climbing the world’s highest mountain has changed
            dramatically. Today, hundreds of mountaineers manage the feat each
            year thanks to improvements in knowledge, technology, and the
            significant infrastructure provided by commercially guided
            expeditions that provide a veritable highway up the mountain for
            those willing to accept both the.......
          </p>
        </article>
      </section>
    </main>
  );
}
