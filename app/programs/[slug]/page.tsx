import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProgramBySlug, programs } from "../../lib/data";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const program = getProgramBySlug(params.slug);
  if (!program) return { title: "Not Found" };

  return {
    title: `${program.name} Affiliate Program`,
    description: `${program.description} Commission: ${program.commission}. Cookie: ${program.cookieDuration}. Payout: ${program.payoutThreshold}.`,
  };
}

export default function ProgramDetailPage({ params }: Props) {
  const program = getProgramBySlug(params.slug);
  if (!program) notFound();

  const typeLabel =
    program.commissionType === "recurring"
      ? "Recurring Commission"
      : program.commissionType === "one-time"
        ? "One-time Payment"
        : "Hybrid Model";

  return (
    <>
      {/* ── Detail Hero ────────────────────────────────── */}
      <section className="detail-hero">
        <div className="container">
          <nav className="detail-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="detail-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <Link href="/programs">Programs</Link>
            <span className="detail-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span style={{ color: "var(--ink)" }}>{program.name}</span>
          </nav>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "16px", marginBottom: "12px" }}>
            <span className="label" style={{ paddingTop: "8px" }}>
              {program.category}
            </span>
            {program.featured && (
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  background: "var(--accent-light)",
                  padding: "5px 12px",
                  borderRadius: "100px",
                }}
              >
                Featured
              </span>
            )}
          </div>

          <h1 className="display detail-title">{program.name}</h1>
          <p className="detail-tagline">{program.tagline}</p>

          {/* Key Stats */}
          <div className="detail-stats" role="list" aria-label="Program key statistics">
            <div className="detail-stat" role="listitem">
              <div className="detail-stat__val display">
                {program.commissionValue}
              </div>
              <div className="detail-stat__label">Commission Rate</div>
            </div>
            <div className="detail-stat" role="listitem">
              <div className="detail-stat__val display">
                {program.cookieDuration}
              </div>
              <div className="detail-stat__label">Cookie Duration</div>
            </div>
            <div className="detail-stat" role="listitem">
              <div className="detail-stat__val display">
                {program.payoutThreshold}
              </div>
              <div className="detail-stat__label">Min. Payout</div>
            </div>
            <div className="detail-stat" role="listitem">
              <div className="detail-stat__val display" style={{ fontSize: "20px", paddingTop: "6px" }}>
                {typeLabel}
              </div>
              <div className="detail-stat__label">Commission Type</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Detail Body ────────────────────────────────── */}
      <section className="detail-body">
        <div className="container">
          <div className="detail-body__inner">
            {/* Main Content */}
            <div>
              <div className="detail-section">
                <h2 className="detail-section__title">About the Program</h2>
                <p className="detail-section__text">{program.longDescription}</p>
              </div>

              <div className="detail-section">
                <h2 className="detail-section__title">Commission Structure</h2>
                <p className="detail-section__text">{program.commission}</p>
              </div>

              <div className="detail-section">
                <h2 className="detail-section__title">Requirements to Join</h2>
                <p className="detail-section__text">{program.requirements}</p>
              </div>

              <div className="detail-section">
                <h2 className="detail-section__title">Pros & Cons</h2>
                <div className="pros-cons">
                  <div>
                    <div className="pros__title">Pros</div>
                    <ul className="pros">
                      {program.pros.map((pro, i) => (
                        <li key={i}>{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="cons__title">Cons</div>
                    <ul className="cons">
                      {program.cons.map((con, i) => (
                        <li key={i}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="detail-sidebar" aria-label="Join program">
              <div className="detail-cta-box">
                <div className="detail-cta-box__label">Commission</div>
                <div className="detail-cta-box__commission display">
                  {program.commissionValue}
                </div>
                <div className="detail-cta-box__type">{typeLabel}</div>

                <a
                  href={`https://${program.slug}.com/affiliates`}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="detail-cta-btn"
                  aria-label={`Join ${program.name} affiliate program (opens in new tab)`}
                >
                  Join Program →
                </a>
              </div>

              <div className="detail-meta-box">
                <div className="detail-meta-row">
                  <span className="detail-meta-row__key">Cookie</span>
                  <span className="detail-meta-row__val">
                    {program.cookieDuration}
                  </span>
                </div>
                <div className="detail-meta-row">
                  <span className="detail-meta-row__key">Min. Payout</span>
                  <span className="detail-meta-row__val">
                    {program.payoutThreshold}
                  </span>
                </div>
                <div className="detail-meta-row">
                  <span className="detail-meta-row__key">Payout Via</span>
                  <span className="detail-meta-row__val">
                    {program.payoutMethods.join(", ")}
                  </span>
                </div>
                <div className="detail-meta-row">
                  <span className="detail-meta-row__key">Category</span>
                  <span className="detail-meta-row__val"
                    style={{ textTransform: "capitalize" }}
                  >
                    {program.category}
                  </span>
                </div>
                <div className="detail-meta-row">
                  <span className="detail-meta-row__key">Type</span>
                  <span className="detail-meta-row__val">{typeLabel}</span>
                </div>
              </div>

              <p
                style={{
                  fontSize: "11px",
                  color: "var(--ink-light)",
                  lineHeight: 1.6,
                  marginTop: "16px",
                  paddingTop: "16px",
                  borderTop: "1px solid var(--border)",
                }}
              >
                * Affiliate disclosure: This page contains affiliate links. We
                may earn a commission if you join a program through our link, at
                no cost to you.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Back nav ────────────────────────────────────── */}
      <div
        style={{
          borderTop: "1px solid var(--border)",
          padding: "40px 0 64px",
        }}
      >
        <div className="container">
          <Link href="/programs" className="btn-ghost">
            <span style={{ transform: "rotate(180deg)", display: "inline-block" }}>→</span>
            &nbsp; Back to All Programs
          </Link>
        </div>
      </div>
    </>
  );
}
