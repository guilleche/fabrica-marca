import { forwardRef } from "react";
import BrandMark from "./BrandMark";

const OnePager = forwardRef(function OnePager({ data, canvas }, ref) {
  const { titulo, subtitulo, descripcion, datos_clave = [], cta } = data;
  return (
    <div
      ref={ref}
      style={{
        width: canvas.w,
        height: canvas.h,
        background: "var(--paper)",
        fontFamily: "var(--font-inter), Inter, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ background: "var(--ink)", padding: "44px 52px 40px", position: "relative" }}>
        <BrandMark size={26} light />
        <h1 style={{ fontSize: 30, fontWeight: 700, color: "#fff", letterSpacing: -0.6, margin: "20px 0 8px" }}>
          {titulo || "Nombre del servicio"}
        </h1>
        {subtitulo && (
          <p style={{ fontSize: 15, color: "var(--mint)", fontWeight: 500, margin: 0 }}>{subtitulo}</p>
        )}
      </div>

      <div style={{ padding: "36px 52px", display: "flex", flexDirection: "column", flex: 1 }}>
        {descripcion && (
          <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7, marginTop: 0, maxWidth: 620 }}>
            {descripcion}
          </p>
        )}

        <div
          style={{
            marginTop: 20,
            fontSize: 10,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            color: "var(--subtle)",
            marginBottom: 12,
          }}
        >
          Datos clave
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {datos_clave.map((d, i) => (
            <div
              key={i}
              style={{
                border: "1px solid var(--mist)",
                borderRadius: "var(--r-card)",
                padding: "16px 16px",
              }}
            >
              <div style={{ fontSize: 26, fontWeight: 700, color: "var(--mint)", letterSpacing: -0.6 }}>
                {d.valor || "—"}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, lineHeight: 1.4 }}>{d.descripcion}</div>
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }} />

        {cta && (
          <div
            style={{
              alignSelf: "flex-start",
              padding: "12px 26px",
              background: "var(--ink)",
              color: "#fff",
              borderRadius: "var(--r-btn)",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            {cta}
          </div>
        )}
      </div>
    </div>
  );
});

export default OnePager;
