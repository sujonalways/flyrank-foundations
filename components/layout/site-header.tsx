import Link from "next/link";
const navigation = [
  { href: "/", label: "Home" },
  { href: "/playground", label: "Playground" },
  { href: "/health-check", label: "Health check" },
  { href: "/dashboard", label: "Dashboard" },
];
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label="AccessLab home">
          Access<span className="brand-mark">Lab</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link className="nav-link" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-link" href="/login">
            Log in
          </Link>
          <Link className="button button-primary" href="/signup">
            Sign up
          </Link>
        </nav>
      </div>
    </header>
  );
}
