import Link from "next/link";

export function LogoMark({ size = 24 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: "var(--mint)",
        borderRadius: "var(--r-tag)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontSize: size * 0.42,
        fontWeight: 600,
        flexShrink: 0,
        boxShadow: "var(--shadow-sm)",
      }}
    >
      FA
    </div>
  );
}

export default function Shell({ eyebrow, title, subtitle, back, children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 24px 80px",
      }}
    >
      <div style={{ width: "100%", maxWidth: 1120, marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <LogoMark />
          <span style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", letterSpacing: -0.28 }}>
            Fábrica de Assets de Marca
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div>
            {back && (
              <Link
                href={back}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 12,
                  color: "var(--subtle)",
                  marginBottom: 8,
                }}
              >
                ← Volver
              </Link>
            )}
            {eyebrow && (
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--mint)",
                  marginBottom: 6,
                }}
              >
                {eyebrow}
              </div>
            )}
            <h1 style={{ fontSize: 22, fontWeight: 600, color: "var(--ink)", letterSpacing: -0.44, lineHeight: 1.1 }}>
              {title}
            </h1>
            {subtitle && (
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 4, letterSpacing: -0.13, maxWidth: 560 }}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
