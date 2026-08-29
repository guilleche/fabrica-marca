import { forwardRef } from "react";
import BrandMark from "./BrandMark";

const Portada = forwardRef(function Portada({ data, canvas }, ref) {
  const { titulo, subtitulo, autor, fecha } = data;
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
      }}
    >
      <BrandMark size={36} light />

      <div>
        <div style={{ width: 64, height: 4, background: "var(--mint)", borderRadius: 2, marginBottom: 24 }} />
        <h1 style={{ fontSize: 56, fontWeight: 700, color: "#fff", letterSpacing: -1.4, lineHeight: 1.1, margin: 0 }}>
          {titulo || "Título de la presentación"}
        </h1>
        {subtitulo && (
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.65)", marginTop: 16, maxWidth: 700 }}>{subtitulo}</p>
        )}
      </div>

      <div style={{ display: "flex", gap: 24, fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
        {autor && <span>{autor}</span>}
        {fecha && <span>{fecha}</span>}
      </div>
    </div>
  );
});

export default Portada;
