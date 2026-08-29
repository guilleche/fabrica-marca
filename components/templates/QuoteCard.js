import { forwardRef } from "react";
import BrandMark from "./BrandMark";

const QuoteCard = forwardRef(function QuoteCard({ data, canvas }, ref) {
  const { quote, autor, imagen } = data;
  return (
    <div
      ref={ref}
      style={{
        width: canvas.w,
        height: canvas.h,
        background: "var(--ink)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 96,
        textAlign: "center",
        fontFamily: "var(--font-inter), Inter, sans-serif",
        position: "relative",
      }}
    >
      <div style={{ fontSize: 120, color: "var(--mint)", lineHeight: 1, marginBottom: 16, fontWeight: 700 }}>
        &ldquo;
      </div>
      <p
        style={{
          fontSize: 44,
          fontWeight: 500,
          color: "#ffffff",
          lineHeight: 1.35,
          letterSpacing: -0.5,
          margin: 0,
          maxWidth: 820,
        }}
      >
        {quote || "Frase o testimonio destacado"}
      </p>

      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 48 }}>
        {imagen ? (
          <img
            src={imagen}
            alt=""
            style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
          />
        ) : (
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.12)",
            }}
          />
        )}
        {autor && (
          <span style={{ fontSize: 20, color: "rgba(255,255,255,0.7)", letterSpacing: -0.2 }}>{autor}</span>
        )}
      </div>

      <div style={{ position: "absolute", bottom: 56, right: 56 }}>
        <BrandMark size={36} light />
      </div>
    </div>
  );
});

export default QuoteCard;
