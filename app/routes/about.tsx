import { Link } from "react-router";
import { experience, siteIdentity } from "~/data/site";

export function meta() {
  return [{ title: `关于我 — ${siteIdentity.name}` }, { name: "description", content: "我在上海做 AI 产品，写 Agent、RAG 和知识工程实践，也参与开源。" }];
}

export default function About() {
  return (
    <main id="main-content">
      <header className="about-hero">
        <div className="section-frame">
          <div>
            <p className="home-kicker"><span />关于我<i />上海，中国</p>
            <h1>你好，我是<br />{siteIdentity.name}<span>.</span></h1>
            <p className="lede">一名 AI 独立开发者，也在探索一个人能做出怎样的产品。</p>
            <div className="home-links">
              <a href={siteIdentity.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href="/#open-source">我的开源贡献 <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <img src="/illustrations/desk.webp" alt="" width="1460" height="848" />
        </div>
      </header>

      <div className="section-frame about-grid">
        <section className="about-copy">
          <h2>我在做什么</h2>
          <p>我在做能帮人查资料、处理业务的 AI 产品。做知识库时，我关心的一个细节是，读者能不能从回答里的一个数字，点回那份文档里对应的那一页。</p>
          <p>做 Agent 时，我常常要决定哪些事交给模型判断，哪些事得由程序把关。比如，同一张工单重试了两次，系统里应该只有一条记录。</p>
          <p>我把这些取舍写进了<Link to="/articles/rag-evidence-chain" reloadDocument>关于 RAG 证据链的文章</Link>和<Link to="/articles/agent-workflow-boundaries" reloadDocument>关于 Agent 工作流的笔记</Link>。</p>
          <h3>技术与兴趣</h3>
          <ul className="skill-cloud">
            {["AI Agent", "RAG", "React", "TypeScript", "Python", "System Design", "Product Thinking"].map(skill => <li key={skill}>{skill}</li>)}
          </ul>
        </section>
        <section>
          <h2>经历与方向</h2>
          <div className="timeline">
            {experience.map(item => (
              <article key={item.period}>
                <p className="mono">{item.period}</p>
                <h3>{item.role}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <aside className="section-frame about-note">
        <p>我相信好的系统不只追求效率，也应当为重要的人和重要的时刻留出位置。</p>
        <p lang="en">Some signals are meant to be understood quietly. <span>LSB / ZYT</span></p>
      </aside>
    </main>
  );
}
