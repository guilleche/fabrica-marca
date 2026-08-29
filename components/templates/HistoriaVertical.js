import { forwardRef } from "react";
import BrandMark from "./BrandMark";

const HistoriaVertical = forwardRef(function HistoriaVertical({ data, canvas }, ref) {
  const { eyebrow, titulo, texto, cta, imagen } = data;
  return (
    <div
      ref={ref}
      style={{
        width: canvas.w,
        height: canvas.h,
        background: "var(--ink)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        fontFamily: "var(--font-inter), Inter, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {imagen && (
        <img
          src={imagen}
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(8,9,10,0.2) 0%, rgba(8,9,10,0.85) 75%)",
        }}
      />

      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}>
        <BrandMark size={44} light />
        {eyebrow && (
          <span
            style={{
              fontSize: 22,
              fontWeight: 500,
              padding: "8px 18px",
              borderRadius: 999,
              background: "var(--mint-10)",
              color: "var(--mint)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {eyebrow}
          </span>
        )}
      </div>

      <div style={{ position: "relative" }}>
        <h1
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: -2,
            lineHeight: 1.05,
            margin: 0,
            marginBottom: 28,
          }}
        >
          {titulo || "Título de la historia"}
        </h1>
        {texto && (
          <p style={{ fontSize: 30, color: "rgba(255,255,255,0.75)", lineHeight: 1.5, margin: 0, marginBottom: 40 }}>
            {texto}
          </p>
        )}
        {cta && (
          <div
            style={{
              display: "inline-flex",
              padding: "16px 32px",
              background: "var(--mint)",
              color: "#fff",
              borderRadius: "var(--r-btn)",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            {cta}
          </div>
        )}
      </div>
    </div>
  );
});

export default HistoriaVertical;
