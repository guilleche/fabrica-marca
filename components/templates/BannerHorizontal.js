import { forwardRef } from "react";
import BrandMark from "./BrandMark";

const BannerHorizontal = forwardRef(function BannerHorizontal({ data, canvas }, ref) {
  const { titulo, texto, cta, imagen } = data;
  return (
    <div
      ref={ref}
      style={{
        width: canvas.w,
        height: canvas.h,
        background: "var(--paper)",
        display: "flex",
        fontFamily: "var(--font-inter), Inter, sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          flex: "1 1 58%",
          padding: "56px 56px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 18,
        }}
      >
        <BrandMark size={32} />
        <h1
          style={{
            fontSize: 46,
            fontWeight: 700,
            color: "var(--ink)",
            letterSpacing: -1.2,
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          {titulo || "Título del banner"}
        </h1>
        {texto && (
          <p style={{ fontSize: 18, color: "var(--muted)", lineHeight: 1.5, margin: 0, maxWidth: 460 }}>{texto}</p>
        )}
        {cta && (
          <div
            style={{
              marginTop: 8,
              alignSelf: "flex-start",
              padding: "10px 22px",
              background: "var(--ink)",
              color: "#fff",
              borderRadius: "var(--r-btn)",
              fontSize: 15,
              fontWeight: 500,
              letterSpacing: -0.15,
            }}
          >
            {cta}
          </div>
        )}
      </div>
      <div
        style={{
          flex: "1 1 42%",
          background: imagen ? "var(--ink)" : "var(--mint)",
          position: "relative",
        }}
      >
        {imagen && (
          <img src={imagen} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        )}
      </div>
    </div>
  );
});

export default BannerHorizontal;
