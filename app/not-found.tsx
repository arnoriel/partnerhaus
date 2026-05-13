import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        textAlign: "center",
        padding: "80px 32px",
      }}
    >
      <span
        className="display"
        style={{
          fontSize: "120px",
          color: "var(--border)",
          lineHeight: 1,
          marginBottom: "24px",
        }}
      >
        404
      </span>
      <h1
        className="display"
        style={{ fontSize: "32px", marginBottom: "16px" }}
      >
        Page not found
      </h1>
      <p
        style={{
          fontSize: "15px",
          color: "var(--ink-mid)",
          marginBottom: "40px",
        }}
      >
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/" className="btn-primary">
        Back to Home →
      </Link>
    </div>
  );
}
