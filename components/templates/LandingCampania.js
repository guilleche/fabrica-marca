import { forwardRef } from "react";
import BrandMark from "./BrandMark";

const LandingCampania = forwardRef(function LandingCampania({ data, canvas }, ref) {
  const { eyebrow, titulo, subtitulo, cta, imagen, secciones = [] } = data;
  return (
    <div
      ref={ref}
      style={{
        width: canvas.w,
        minHeight: canvas.h,
        background: "var(--paper)",
        fontFamily: "var(--font-inter), Inter, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HERO */}
      <div
        style={{
          background: "var(--ink)",
          padding: "80px 80px 96px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {imagen && (
          <img
            src={imagen}
            alt=""
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }}
          />
        )}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <BrandMark size={40} light />
          {eyebrow && (
            <span
              style={{
                marginTop: 24,
                fontSize: 13,
                fontWeight: 500,
                padding: "6px 16px",
                borderRadius: 999,
                background: "var(--mint-10)",
                color: "var(--mint)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {eyebrow}
            </span>
          )}
          <h1
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: -1.4,
              lineHeight: 1.1,
              margin: "24px 0 0",
              maxWidth: 900,
            }}
          >
            {titulo || "Título de la campaña"}
          </h1>
          {subtitulo && (
            <p style={{ fontSize: 20, color: "rgba(255,255,255,0.7)", marginTop: 18, maxWidth: 640 }}>{subtitulo}</p>
          )}
          {cta && (
            <div
              style={{
                marginTop: 36,
                padding: "16px 36px",
                background: "var(--mint)",
                color: "#fff",
                borderRadius: "var(--r-btn)",
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              {cta}
            </div>
          )}
        </div>
      </div>

      {/* SECCIONES */}
      <div style={{ padding: "72px 80px", display: "flex", flexDirection: "column", gap: 28 }}>
        {secciones.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 24,
              alignItems: "flex-start",
              border: "1px solid var(--mist)",
              borderRadius: "var(--r-card)",
              padding: "28px 32px",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "var(--r-card)",
                background: "var(--mint-10)",
                color: "var(--mint)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 600, color: "var(--ink)", margin: 0, marginBottom: 8 }}>
                {s.titulo || `Sección ${i + 1}`}
              </h3>
              {s.texto && <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.6, margin: 0 }}>{s.texto}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default LandingCampania;
