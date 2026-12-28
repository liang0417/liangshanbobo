import { useEffect, useState } from "react";
import { Link } from "react-router";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Route } from "./+types/article-detail";
import { siteIdentity } from "~/data/site";
import { getArticle } from "~/lib/content.server";

export function loader({ params }: Route.LoaderArgs) {
  const article = getArticle(params.slug ?? "");
  if (!article) throw new Response("Not Found", { status: 404 });
  return { article };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    { title: loaderData ? `${loaderData.article.title} — ${siteIdentity.name}` : "文章不存在" },
    { name: "description", content: loaderData?.article.summary ?? "" },
  ];
}

// 锚点变化会触发路由重渲染。保持组件引用稳定，目录才能持续测量同一批标题。
// 用原文行号生成锚点，同名小节也能单独定位。
const markdownComponents: Components = {
  h2: ({ node, ...props }) => <h2 id={`section-${node?.position?.start.line}`} {...props} />,
};

function Contents() {
  const [sections, setSections] = useState<{ id: string; text: string }[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    // 直接使用 Markdown 实际渲染的标题，排除代码示例中的井号与格式符。
    const headings = [...document.querySelectorAll(".prose h2")];
    if (!headings.length) return;
    setSections(headings.map(h => ({ id: h.id, text: h.textContent ?? "" })));

    // 最后一节可能比视口短，到页底时仍要高亮它。
    function highlight() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passed = headings.filter(h => h.getBoundingClientRect().top <= 96);
      setActive((atEnd ? headings.at(-1) : passed.at(-1))?.id ?? "");
    }
    highlight();
    window.addEventListener("scroll", highlight, { passive: true });
    return () => window.removeEventListener("scroll", highlight);
  }, []);

  if (!sections.length) return null;
  const links = sections.map(({ id, text }) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{text}</a>
  ));
  return (
    <nav className="contents" aria-label="本文目录">
      <div className="contents-wide"><h2>本文目录</h2>{links}</div>
      <details><summary>本文目录</summary>{links}</details>
    </nav>
  );
}

export default function ArticleDetail({ loaderData }: Route.ComponentProps) {
  const { article } = loaderData;
  return (
    <main id="main-content" className="article-page">
      <header className="article-header">
        <div className="section-frame">
          <div>
            <Link className="back-link" to="/articles" reloadDocument>← 全部文章</Link>
            <h1>{article.title}</h1>
            <p className="lede">{article.summary}</p>
            <div className="article-byline">
              <Link to="/about" reloadDocument>{siteIdentity.name}</Link>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              <span>{article.readingTime}</span>
            </div>
          </div>
          <img src={article.cover} width="960" height="540" alt="" />
        </div>
      </header>
      <div className="section-frame reading-layout">
        <Contents key={article.slug} />
        <article className="prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {article.content}
          </ReactMarkdown>
          <footer className="article-end">
            <div>{article.tags.map(tag => <span key={tag}>#{tag}</span>)}</div>
            {/* 从目录返回时保留明确的页内锚点，避免静态站触发路由数据请求。 */}
            <a href="#top">回到顶部 ↑</a>
          </footer>
        </article>
      </div>
    </main>
  );
}
