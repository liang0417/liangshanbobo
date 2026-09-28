import { Link } from "react-router";
import type { Route } from "./+types/home";
import { experience, siteIdentity } from "~/data/site";
import { getArticles } from "~/lib/content.server";

export function meta() {
  return [
    { title: `${siteIdentity.name} — AI Independent Builder` },
    { name: "description", content: "Liangshanbobo 的技术文章与学习笔记。" },
  ];
}

export function loader() {
  return { articles: getArticles().slice(0, 4) };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <main id="main-content" className="section-frame home-page">
      <section className="home-intro">
        <p className="home-kicker">独立开发者 · 上海</p>
        <h1>Liangshanbobo</h1>
        <p className="home-intro-copy">关注 Agent、RAG 与知识工程。我把真实业务问题做成可运行、可验证、能持续迭代的 AI 产品，也在这里记录工程判断和踩坑过程。</p>
        <div className="home-links">
          <a href={siteIdentity.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          <Link to="/about" reloadDocument>关于我</Link>
        </div>
      </section>


      <div className="home-layout">
        <section className="home-primary">
          <div className="section-title-row">
            <h2>最近文章</h2>
            <Link to="/articles" reloadDocument>查看全部</Link>
          </div>
          <div className="writing-list">
            {loaderData.articles.map((article) => (
              <Link className="writing-row" key={article.slug} to={`/articles/${article.slug}`} reloadDocument>
                <div>
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                </div>
                <span className="writing-meta">{article.publishedAt}<br />{article.readingTime}</span>
              </Link>
            ))}
          </div>
        </section>

      </div>

      <section className="work-notes">
        <div className="section-title-row"><h2>工作方式</h2></div>
        {experience.map((item) => (
          <article key={item.period}>
            <span>{item.period}</span><h3>{item.role}</h3><p>{item.summary}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
