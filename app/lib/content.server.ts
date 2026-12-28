import matter from "gray-matter";

export interface ArticleSummary {
  slug: string;
  cover: string;
  title: string;
  summary: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  featured: boolean;
}

export interface Article extends ArticleSummary {
  content: string;
}

const articleModules = import.meta.glob<string>("../content/articles/*.md", {
  eager: true,
  import: "default",
  query: "?raw",
});

// 站内三个入口按同一个文件名取封面，新增文章未配图时使用站点山景。
const covers: Record<string, string> = {
  "fde-field-to-product-loop": "/home/field.webp",
  "agent-workflow-boundaries": "/home/agent.webp",
  "rag-evidence-chain": "/home/evidence.webp",
  "rag-evaluation-debugging": "/illustrations/evaluation.webp",
  "rag-no-evidence-response": "/illustrations/absence.webp",
  "rag-embedding-version-migration": "/illustrations/migration.webp",
  "rag-hybrid-search-why": "/illustrations/hybrid.webp",
  "building-reliable-ai-products": "/illustrations/reliable.webp",
  "react-vite-static-content": "/illustrations/web.webp",
  "knowledge-workbench-notes": "/illustrations/workbench.webp",
  "rag-metadata-filter-order": "/illustrations/permissions.webp",
  "rag-top-k-is-a-budget": "/illustrations/top-k.webp",
  "rag-chunk-boundaries": "/illustrations/chunks.webp",
};

function parseArticle(path: string, raw: string): Article {
  const { data, content } = matter(raw);
  const slug = path.split("/").pop()?.replace(/\.md$/, "") ?? "article";
  const chineseChars = [...content.matchAll(/\p{Script=Han}/gu)].length;
  const otherWords = content.match(/[A-Za-z0-9][A-Za-z0-9+/-]*/g)?.length ?? 0;
  const readingMinutes = Math.max(1, Math.ceil((chineseChars + otherWords * 2) / 350));

  return {
    slug,
    cover: covers[slug] ?? "/home/terrain.webp",
    title: String(data.title ?? slug),
    summary: String(data.summary ?? ""),
    publishedAt: String(data.publishedAt ?? ""),
    readingTime: `约 ${readingMinutes} 分钟阅读`,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    content,
  };
}

export function getArticles(): Article[] {
  return Object.entries(articleModules)
    .map(([path, raw]) => parseArticle(path, raw))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

// 静态列表只序列化卡片所需的元数据，避免把所有文章正文也写入 HTML。
export function getArticleSummaries(): ArticleSummary[] {
  return getArticles().map(({ content, ...summary }) => summary);
}

export function getArticle(slug: string) {
  return getArticles().find((article) => article.slug === slug);
}
