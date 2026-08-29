import { forwardRef } from "react";
import BrandMark from "./BrandMark";

const OfertaComercial = forwardRef(function OfertaComercial({ data, canvas }, ref) {
  const { titulo, cliente, resumen, items = [], precio, validez } = data;
  return (
    <div
      ref={ref}
      style={{
        width: canvas.w,
        height: canvas.h,
        background: "var(--paper)",
        padding: "48px 52px",
        fontFamily: "var(--font-inter), Inter, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
        <BrandMark size={26} />
        <span style={{ fontSize: 12, fontWeight: 500, color: "var(--muted)", letterSpacing: -0.12 }}>
          Propuesta comercial
        </span>
      </div>

      <h1 style={{ fontSize: 30, fontWeight: 700, color: "var(--ink)", letterSpacing: -0.6, margin: 0 }}>
        {titulo || "Propuesta comercial"}
      </h1>
      {cliente && (
        <p style={{ fontSize: 13, color: "var(--mint)", fontWeight: 500, marginTop: 6 }}>Preparado para {cliente}</p>
      )}
      {resumen && (
        <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, marginTop: 14, maxWidth: 560 }}>{resumen}</p>
      )}

      <div
        style={{
          marginTop: 28,
          fontSize: 10,
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          color: "var(--subtle)",
          marginBottom: 10,
        }}
      >
        Qué incluye
      </div>
      <div style={{ border: "1px solid var(--mist)", borderRadius: "var(--r-card)", overflow: "hidden" }}>
        {items.map((it, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 12,
              padding: "14px 16px",
              borderBottom: i === items.length - 1 ? "none" : "1px solid var(--mist)",
              background: i % 2 === 0 ? "var(--paper)" : "#fafafa",
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--mint)", marginTop: 6, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>{it.label || `Ítem ${i + 1}`}</div>
              {it.detail && <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{it.detail}</div>}
            </div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderTop: "1px solid var(--mist)",
          paddingTop: 20,
        }}
      >
        <div>
          <div style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--subtle)" }}>
            Inversión
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "var(--ink)", letterSpacing: -0.6, marginTop: 4 }}>
            {precio || "A definir"}
          </div>
        </div>
        {validez && (
          <div style={{ fontSize: 12, color: "var(--muted)" }}>{validez}</div>
        )}
      </div>
    </div>
  );
});

export default OfertaComercial;
