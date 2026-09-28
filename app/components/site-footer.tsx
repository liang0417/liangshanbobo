import { Link } from "react-router";
import { siteIdentity } from "~/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-title">Liangshanbobo</p>
        <p className="muted">技术文章与学习笔记。</p>
      </div>
      <div className="footer-links">
        <a href={siteIdentity.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        <a href={siteIdentity.repositoryUrl} target="_blank" rel="noreferrer">Source</a>
        <Link to="/articles" reloadDocument>文章</Link>
      </div>
      <p className="footer-meta">© 2026 {siteIdentity.name} · Shanghai</p>
    </footer>
  );
}
