import { Link } from "react-router";
import type { ArticleSummary } from "~/lib/content.server";

export function ArticleCard({ article, archive = false }: { article: ArticleSummary; archive?: boolean }) {
  // 列表标题直接隶属页面标题，首页卡片则位于“精选文章”下。
  const Heading = archive ? "h2" : "h3";
  return (
    <Link className="writing-row" to={`/articles/${article.slug}`} reloadDocument>
      <div className="writing-cover">
        <img src={article.cover} width="960" height="540" loading="lazy" alt="" />
      </div>
      <div className="writing-meta">
        <strong>{article.tags[0]}</strong>
        <time dateTime={article.publishedAt}>{article.publishedAt}</time>
        <span>{article.readingTime}</span>
      </div>
      <Heading>{article.title}</Heading>
      {archive && <p>{article.summary}</p>}
    </Link>
  );
}
