import { useState } from "react";
import type { Route } from "./+types/articles";
import { ArticleCard } from "~/components/article-card";
import { siteIdentity } from "~/data/site";
import { getArticleSummaries } from "~/lib/content.server";

export function meta() {
  return [{ title: `文章 — ${siteIdentity.name}` }, { name: "description", content: "关于 AI 工程、产品设计、知识系统与前端开发的实践笔记。" }];
}

export function loader() {
  return { articles: getArticleSummaries() };
}

// 主导航只展示常读主题，细分标签仍能通过搜索找到。
const topics = [
  { label: "全部", tags: [] },
  { label: "RAG", tags: ["RAG"] },
  { label: "Agent", tags: ["Agent"] },
  { label: "产品实践", tags: ["Product", "UX"] },
  { label: "前端", tags: ["React", "Vite"] },
];

export default function Articles({ loaderData }: Route.ComponentProps) {
  const [topic, setTopic] = useState(topics[0]);
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = loaderData.articles.filter(({ title, tags }) =>
    (!topic.tags.length || tags.some(tag => topic.tags.includes(tag))) &&
    [title, ...tags].some(text => text.toLowerCase().includes(needle))
  );

  return (
    <main id="main-content">
      <header className="archive-hero">
        <div className="landscape" aria-hidden="true">
          <img src="/home/terrain.webp" width="2000" height="1040" alt="" />
        </div>
        <div className="section-frame">
          <p className="home-kicker"><span />写作归档<i />{loaderData.articles.length} 篇</p>
          <h1>文章与笔记<span>.</span></h1>
          <p>从 AI 工程到产品设计，记录我在开发中遇到的问题和解法。</p>
        </div>
      </header>
      <div className="section-frame archive">
        <div className="archive-tools">
          <div className="filter-row" role="group" aria-label="文章主题">
            {topics.map(item => (
              <button key={item.label} type="button" aria-pressed={topic === item} onClick={() => setTopic(item)}>
                {item.label}
              </button>
            ))}
          </div>
          <label className="article-search">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" />
            </svg>
            <input type="search" aria-label="搜索标题或标签" placeholder="搜索标题或标签" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
        </div>
        <p role="status" className="sr-only">找到 {visible.length} 篇文章</p>
        <div className="writing-list">
          {visible.map(article => <ArticleCard key={article.slug} article={article} archive />)}
        </div>
        {!visible.length && (
          <div className="archive-empty">
            <p>没有找到符合条件的文章</p>
            <button type="button" onClick={() => { setTopic(topics[0]); setQuery(""); }}>清空筛选</button>
          </div>
        )}
      </div>
    </main>
  );
}
