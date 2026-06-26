import useNews from "../../hooks/useNews";
import "./NewsWidget.css";

export default function NewsWidget() {
  const {
    articles,
    loading,
    error,
  } = useNews();

  if (loading) {
    return (
      <section className="news-widget">
        <div className="news-loading">
          Loading latest news...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="news-widget">
        <div className="news-error">
          {error}
        </div>
      </section>
    );
  }

  if (!articles.length) {
    return (
      <section className="news-widget">
        <div className="news-error">
          No news available.
        </div>
      </section>
    );
  }

  const article = articles[0];

  const publishedTime = new Date(
    article.publishedAt
  ).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="news-widget">

      <div className="news-image">

        <img
          src={article.image}
          alt={article.title}
        />

        <div className="news-overlay">

          <h2>
            {article.title}
          </h2>

          <p>
            {publishedTime}
          </p>

        </div>

      </div>

      <div className="news-content">

        <p>
          {article.description}
        </p>

        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="news-read-more"
        >
          Read Full Article →
        </a>

      </div>

    </section>
  );
}
