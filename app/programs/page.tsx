import type { Metadata } from "next";
import Link from "next/link";
import { programs, categories } from "../lib/data";

export const metadata: Metadata = {
  title: "All Affiliate Programs",
  description:
    "Browse all curated affiliate programs for web designers, developers, and digital creators. Full details on commissions, cookie durations, and requirements.",
};

export default function ProgramsPage({
  searchParams,
}: {
  searchParams: { cat?: string };
}) {
  const activeCategory = searchParams?.cat ?? "all";

  const filtered =
    activeCategory === "all"
      ? programs
      : programs.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* ── Page Hero ──────────────────────────────────── */}
      <section className="page-hero">
        <div className="container">
          <span className="label" style={{ marginBottom: 16, display: "block" }}>
            All Programs
          </span>
          <h1 className="display page-hero__title">
            Affiliate
            <br />
            <em
              className="display-italic"
              style={{ color: "var(--ink-mid)" }}
            >
              Directory
            </em>
          </h1>
          <p className="page-hero__desc">
            {programs.length} curated programs with full commission breakdowns,
            cookie durations, payout methods, and honest pros & cons.
          </p>
        </div>
      </section>

      {/* ── Filter Bar ─────────────────────────────────── */}
      <div className="container">
        <nav className="filter-bar" aria-label="Filter programs by category">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.id === "all" ? "/programs" : `/programs?cat=${cat.id}`}
              className={`filter-btn ${activeCategory === cat.id ? "active" : ""}`}
            >
              {cat.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* ── Programs List ──────────────────────────────── */}
      <section aria-label="Programs list">
        <div className="container">
          {filtered.length === 0 ? (
            <div
              style={{
                padding: "80px 0",
                textAlign: "center",
                color: "var(--ink-light)",
              }}
            >
              <p style={{ fontSize: "14px" }}>
                No programs found in this category yet.
              </p>
            </div>
          ) : (
            <div className="program-list">
              {filtered.map((program) => (
                <Link
                  key={program.slug}
                  href={`/programs/${program.slug}`}
                  className="program-row"
                  aria-label={`View ${program.name} affiliate program`}
                >
                  <span className="program-row__index display">
                    {program.index}
                  </span>

                  <div className="program-row__info">
                    <div className="program-row__name display">
                      {program.name}
                    </div>
                    <div className="program-row__tagline">
                      {program.tagline}
                    </div>
                  </div>

                  <div className="program-row__commission">
                    <div className="program-row__commission-val display">
                      {program.commissionValue}
                    </div>
                    <div className="program-row__commission-type">
                      {program.commissionType}
                    </div>
                  </div>

                  <div className="program-row__cookie">
                    <div
                      style={{
                        fontSize: "14px",
                        color: "var(--ink)",
                        fontWeight: 500,
                      }}
                    >
                      {program.cookieDuration}
                    </div>
                    <div
                      style={{
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "var(--ink-light)",
                        marginTop: "4px",
                        fontWeight: 500,
                      }}
                    >
                      Cookie
                    </div>
                  </div>

                  <div className="program-row__action">
                    <span className="program-row__link">
                      View Details{" "}
                      <span style={{ fontSize: "14px" }}>→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Bottom CTA ──────────────────────────────────── */}
      <section
        style={{
          padding: "80px 0 96px",
          borderTop: "1px solid var(--border)",
          marginTop: "40px",
        }}
        aria-labelledby="programs-cta"
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "24px",
            }}
          >
            <span className="label">Start Earning</span>
            <h2
              id="programs-cta"
              className="display"
              style={{
                fontSize: "clamp(36px, 5vw, 72px)",
                letterSpacing: "-0.02em",
              }}
            >
              Every click can earn you more.
            </h2>
            <p
              style={{
                fontSize: "15px",
                color: "var(--ink-mid)",
                maxWidth: "440px",
                lineHeight: 1.7,
              }}
            >
              Pick a program, apply, and start sharing your unique link with
              your audience today.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
