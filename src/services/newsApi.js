const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

async function fetchNews(url) {
  const response = await fetch(url);
  const data = await response.json();

  if (data.status !== "ok") {
    throw new Error(data.message || "News API error");
  }

  return data.articles || [];
}

export async function getTopHeadlines() {
  const indiaUrl =
    `https://newsapi.org/v2/top-headlines?country=in&pageSize=10&apiKey=${NEWS_API_KEY}`;

  let articles = await fetchNews(indiaUrl);

  if (articles.length === 0) {
    console.log("India returned 0 articles. Falling back to US.");

    const usUrl =
      `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${NEWS_API_KEY}`;

    articles = await fetchNews(usUrl);
  }

  return articles.map((article) => ({
    title: article.title,
    description: article.description,
    image:
      article.urlToImage ||
      "https://placehold.co/800x450?text=News",
    url: article.url,
    publishedAt: article.publishedAt,
  }));
}
