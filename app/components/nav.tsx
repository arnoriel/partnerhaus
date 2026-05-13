import Link from "next/link";

export function Nav() {
  return (
    <header className="nav">
      <div className="container">
        <div className="nav__inner">
          <Link href="/" className="nav__logo" aria-label="Partnerhaus home">
            Partnerhaus
          </Link>

          <nav aria-label="Main navigation">
            <ul className="nav__links">
              <li>
                <Link href="/programs" className="nav__link">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="nav__link">
                  How it Works
                </Link>
              </li>
              <li>
                <Link href="/programs" className="nav__cta">
                  Browse All →
                </Link>
              </li>
            </ul>
          </nav>

          <button
            className="nav__mobile-toggle"
            aria-label="Open menu"
            aria-expanded="false"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
