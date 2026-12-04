import type { NewsArticle } from "../../types";
import { formatLongDate } from "../../utils/format";

interface NewsCardProps {
  article: NewsArticle;
  large?: boolean;
}

export default function NewsCard({ article, large = false }: NewsCardProps) {
  return (
    <article className={`news-card glass ${large ? "news-card-large" : ""}`}>
      <span className="news-tag">{article.category}</span>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
      <div className="news-meta">
        <span>{formatLongDate(article.publishedAt)}</span>
        <span>{article.readTime} min read</span>
      </div>
    </article>
  );
}