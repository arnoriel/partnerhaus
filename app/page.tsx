import Link from "next/link";
import { getFeaturedPrograms } from "./lib/data";
import type { AffiliateProgram } from "./lib/types";

function ProgramCard({ program }: { program: AffiliateProgram }) {
  const typeLabel =
    program.commissionType === "recurring"
      ? "Recurring"
      : program.commissionType === "one-time"
        ? "One-time"
        : "Hybrid";

  return (
    <article className="program-card">
      <div className="program-card__top">
        <span className="program-card__index display">{program.index}</span>
        <span className="program-card__category">{program.category}</span>
      </div>

      <h2 className="program-card__name display">{program.name}</h2>
      <p className="program-card__tagline">{program.tagline}</p>
      <p className="program-card__desc">{program.description}</p>

      <div className="program-card__stats">
        <div className="stat-item">
          <span className="stat-item__value display">
            {program.commissionValue}
          </span>
          <span className="stat-item__label">Commission</span>
        </div>
        <div className="stat-item">
          <span className="stat-item__value display">
            {program.cookieDuration}
          </span>
          <span className="stat-item__label">Cookie</span>
        </div>
        <div className="stat-item">
          <span className="stat-item__value display">
            {program.payoutThreshold}
          </span>
          <span className="stat-item__label">Min. Payout</span>
        </div>
      </div>

      <div className="program-card__footer">
        <span
          className={`commission-type ${program.commissionType === "recurring" ? "recurring" : ""}`}
        >
          {typeLabel}
        </span>
        <Link
          href={`/programs/${program.slug}`}
          className="card-link"
          aria-label={`View ${program.name} affiliate program details`}
        >
          Details <span className="arrow">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function HomePage() {
  const featured = getFeaturedPrograms();

  return (
    <>
      {/* ── Hero ───────────────────────────────────────── */}
      <section className="hero" aria-label="Introduction">
        <div className="container">
          <div className="hero__inner">
            {/* Left */}
            <div className="hero__left">
              <div className="hero__eyebrow animate-in">
                <span className="label">Affiliate Program Directory</span>
              </div>

              <h1 className="hero__title display animate-in animate-in-delay-1">
                Earn More.
                <br />
                <span style={{ fontWeight: 300, color: "var(--accent)" }}>Partner Smart.</span>
              </h1>

              <p className="hero__subtitle animate-in animate-in-delay-2">
                A curated directory of the best affiliate programs for web
                designers, developers, and digital creators. Detailed info,
                real numbers, zero fluff.
              </p>

              <div className="hero__actions animate-in animate-in-delay-3">
                <Link href="/programs" className="btn-primary">
                  Browse Programs →
                </Link>
                <Link href="#how-it-works" className="btn-ghost">
                  How it works <span className="arrow">↓</span>
                </Link>
              </div>
            </div>

            {/* Right */}
            <div className="hero__right" aria-hidden="true">
              <div className="hero__stat-top">
                <span className="stat-number display">8+</span>
                <span
                  className="label"
                  style={{ marginTop: "12px", textAlign: "right" }}
                >
                  Curated Programs
                </span>
              </div>

              <div className="hero__stat-bottom">
                <span className="label" style={{ marginBottom: "16px" }}>
                  Categories Available
                </span>
                <div className="hero__categories">
                  <span className="category-chip">Design Tools</span>
                  <span className="category-chip">Hosting</span>
                  <span className="category-chip">Marketing</span>
                  <span className="category-chip">E-commerce</span>
                  <span className="category-chip">SaaS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Programs ──────────────────────────── */}
      <section aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-header__left">
              <span className="label">Featured Programs</span>
              <h2 id="featured-heading" className="section-title display">
                Top Picks
              </h2>
            </div>
            <Link href="/programs" className="btn-ghost">
              View All <span className="arrow">→</span>
            </Link>
          </div>
        </div>

        <div
          className="container"
          style={{ paddingLeft: 0, paddingRight: 0, maxWidth: "none" }}
        >
          <div
            style={{
              maxWidth: 1280,
              margin: "0 auto",
              paddingLeft: 32,
              paddingRight: 32,
            }}
          >
            <div
              className="programs-grid"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {featured.map((program) => (
                <ProgramCard key={program.slug} program={program} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ───────────────────────────────── */}
      <section
        id="how-it-works"
        className="how-it-works"
        aria-labelledby="hiw-heading"
      >
        <div className="container">
          <div className="how-it-works__inner">
            <h2
              id="hiw-heading"
              className="how-it-works__heading display"
            >
              How{" "}
              <em>affiliate</em>
              <br />
              marketing
              <br />
              works
            </h2>

            <ol className="how-it-works__steps">
              <li className="step">
                <span className="step__num">01</span>
                <div className="step__content">
                  <h3 className="step__title">Pick a Program</h3>
                  <p className="step__desc">
                    Browse our curated list of affiliate programs. Filter by
                    category, commission type, or cookie duration to find the
                    right fit for your audience.
                  </p>
                </div>
              </li>

              <li className="step">
                <span className="step__num">02</span>
                <div className="step__content">
                  <h3 className="step__title">Apply & Get Your Link</h3>
                  <p className="step__desc">
                    Sign up directly with the program. Once approved, you
                    receive a unique tracking link or coupon code to share with
                    your audience.
                  </p>
                </div>
              </li>

              <li className="step">
                <span className="step__num">03</span>
                <div className="step__content">
                  <h3 className="step__title">Promote Authentically</h3>
                  <p className="step__desc">
                    Share your link in blog posts, YouTube videos, newsletters,
                    or social media — anywhere your audience is. Only recommend
                    tools you genuinely believe in.
                  </p>
                </div>
              </li>

              <li className="step">
                <span className="step__num">04</span>
                <div className="step__content">
                  <h3 className="step__title">Earn Commissions</h3>
                  <p className="step__desc">
                    When someone signs up through your link within the cookie
                    window, you earn a commission — one-time, recurring, or
                    both, depending on the program.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────── */}
      <section
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "96px 0",
        }}
        aria-labelledby="cta-heading"
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "40px",
              flexWrap: "wrap",
            }}
          >
            <h2
              id="cta-heading"
              className="display"
              style={{
                fontSize: "clamp(40px, 6vw, 88px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                maxWidth: "680px",
              }}
            >
              Ready to start
              <br />
              <span style={{ fontWeight: 300, color: "var(--accent)" }}>earning?</span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--ink-light)",
                  maxWidth: "280px",
                  lineHeight: 1.7,
                }}
              >
                Every program listed includes full details — commission rates,
                cookie durations, payout methods, and real pros & cons.
              </p>
              <Link href="/programs" className="btn-primary">
                Browse All Programs →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}