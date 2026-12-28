import { Link, NavLink, useLocation } from "react-router";
import { navigation, siteIdentity } from "~/data/site";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  // 首页直接定位开源章节，内页则携带锚点返回首页。
  const home = useLocation().pathname === "/";
  return (
    <header id="top" className="site-header">
      <div className="brand">
        <Link to="/" aria-label="返回首页" reloadDocument>
          <svg width="38" height="32" viewBox="0 0 38 32" fill="currentColor" aria-hidden="true">
            <path d="M0 28 14 4Q15 2 16.5 4l3.3 5.8L9.2 28Z" />
            <path fill="var(--accent)" d="m13 28 10-17.4Q24 9 25.3 11L36 28h-9l-3.2-5.8-3.4 5.8Z" />
          </svg>
          {siteIdentity.name}
        </Link>
      </div>
      <nav className="desktop-nav" aria-label="主要导航">
        {navigation.map((item) => (
          item.href.includes("#") ? (
            <a key={item.href} href={home ? item.href.slice(1) : item.href}>{item.label}</a>
          ) : (
            <NavLink key={item.href} to={item.href} end={item.href === "/"} reloadDocument>
              {item.label}
            </NavLink>
          )
        ))}
      </nav>
      <div className="header-actions">
        <button className="command-trigger" type="button" aria-label="搜索页面" data-command-open>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" />
          </svg>
          <kbd>⌘ K</kbd>
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
