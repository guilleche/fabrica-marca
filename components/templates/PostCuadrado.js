import { forwardRef } from "react";
import BrandMark from "./BrandMark";

const PostCuadrado = forwardRef(function PostCuadrado({ data, canvas }, ref) {
  const { eyebrow, titulo, texto, imagen } = data;
  return (
    <div
      ref={ref}
      style={{
        width: canvas.w,
        height: canvas.h,
        background: "var(--paper)",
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
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.16,
          }}
        />
      )}

      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14 }}>
        <BrandMark size={40} />
        {eyebrow && (
          <span
            style={{
              fontSize: 20,
              fontWeight: 500,
              padding: "6px 16px",
              borderRadius: 999,
              background: "var(--mint-10)",
              color: "var(--mint)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </span>
        )}
      </div>

      <div style={{ position: "relative" }}>
        <h1
          style={{
            fontSize: 76,
            fontWeight: 700,
            color: "var(--ink)",
            letterSpacing: -2,
            lineHeight: 1.05,
            margin: 0,
            marginBottom: 24,
            whiteSpace: "pre-wrap",
          }}
        >
          {titulo || "Título del post"}
        </h1>
        {texto && (
          <p style={{ fontSize: 28, color: "var(--muted)", lineHeight: 1.5, margin: 0, maxWidth: 780 }}>
            {texto}
          </p>
        )}
      </div>

      <div style={{ position: "relative", height: 4, width: 96, background: "var(--mint)", borderRadius: 2 }} />
    </div>
  );
});

export default PostCuadrado;
