import { Link } from "react-router";
import type { Route } from "./+types/home";
import { contributions, siteIdentity } from "~/data/site";
import { ArticleCard } from "~/components/article-card";
import { getArticleSummaries } from "~/lib/content.server";

export function meta() {
  return [
    { title: `${siteIdentity.name} — AI 独立开发者` },
    { name: "description", content: "Liangshanbobo 在上海写代码、做 AI 产品，分享 Agent、RAG 与知识工程实践和开源贡献。" },
  ];
}

export function loader() {
  const articles = getArticleSummaries().filter(article => article.featured).slice(0, 3);
  return { articles };
}

function Arrow({ direction = "right" }: { direction?: "right" | "up" | "down" }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-7-7 7 7-7 7" transform={`rotate(${direction === "up" ? -45 : direction === "down" ? 90 : 0} 12 12)`} />
    </svg>
  );
}

function Contribution({ item }: { item: (typeof contributions)[number] }) {
  const { project, repo, status, changes } = item;
  return (
    <article>
      <h3>{project}</h3>
      <span className={status === "已合并" ? "merged" : undefined}>{status}</span>
      <ul>
        {changes.map(([number, summary]) => (
          <li key={number}>
            <a href={`https://github.com/${repo}/pull/${number}`} target="_blank" rel="noreferrer">
              {summary}<span> #{number}<Arrow direction="up" /></span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <main id="main-content" className="home-page">
      <section className="home-intro">
        <div className="landscape" aria-hidden="true">
          <img src="/home/terrain.webp" width="2000" height="1040" fetchPriority="high" alt="" />
          <i /><i /><i />
        </div>
        <div className="home-frame">
          <p className="home-kicker"><span />独立开发者<i />上海，中国</p>
          <h1>{siteIdentity.name}<span>.</span></h1>
          <p className="home-intro-copy">
            我做 AI 产品，专注于 Agent 和 RAG。<br />
            在这里记录工程中的取舍，分享开源实践。
          </p>
          <div className="home-links">
            <a href="#writing">阅读文章<Arrow direction="down" /></a>
            <a href={siteIdentity.githubUrl} target="_blank" rel="noreferrer">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.18c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.5 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.67.42.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
              </svg>
              GitHub<Arrow direction="up" />
            </a>
          </div>
        </div>
      </section>

      <section id="writing" className="home-frame">
        <div className="section-title-row">
          <h2>精选文章</h2>
          <Link to="/articles" reloadDocument>全部文章<Arrow /></Link>
        </div>
        <div className="writing-list">
          {loaderData.articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section id="open-source" className="home-frame contributions">
        <div className="section-title-row">
          <h2>开源贡献</h2>
          <a href="https://github.com/search?q=is%3Apr+author%3Aliang0417+is%3Apublic+-user%3Aliang0417&amp;type=pullrequests" target="_blank" rel="noreferrer">全部公开 PR<Arrow direction="up" /></a>
        </div>
        {contributions.filter(item => item.status === "已合并").map(item => (
          <Contribution key={item.repo} item={item} />
        ))}
        <details>
          <summary>开放中与草稿</summary>
          {contributions.filter(item => item.status !== "已合并").map(item => (
            <Contribution key={item.repo + item.status} item={item} />
          ))}
        </details>
      </section>
    </main>
  );
}
