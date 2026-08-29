import BrandMark from "./BrandMark";

function Slide({ innerRef, canvas, titulo, bullets, index, total, deckTitle }) {
  const bulletLines = (bullets || "")
    .split("\n")
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div
      ref={innerRef}
      style={{
        width: canvas.w,
        height: canvas.h,
        background: "var(--paper)",
        display: "flex",
        flexDirection: "column",
        padding: "56px 64px",
        fontFamily: "var(--font-inter), Inter, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <BrandMark size={22} />
          <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>{deckTitle}</span>
        </div>
        <span style={{ fontSize: 12, color: "var(--faint)" }}>
          {index + 1} / {total}
        </span>
      </div>

      <h2
        style={{
          fontSize: 40,
          fontWeight: 700,
          color: "var(--ink)",
          letterSpacing: -1,
          margin: 0,
          marginBottom: 32,
        }}
      >
        {titulo || `Slide ${index + 1}`}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {bulletLines.map((b, i) => (
          <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--mint)", marginTop: 8, flexShrink: 0 }} />
            <span style={{ fontSize: 20, color: "var(--muted)", lineHeight: 1.5 }}>{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DeckCorto({ data, canvas, registerRef }) {
  const { titulo, slides = [] } = data;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {slides.map((s, i) => (
        <Slide
          key={i}
          innerRef={(node) => registerRef(i, node)}
          canvas={canvas}
          titulo={s.titulo}
          bullets={s.bullets}
          index={i}
          total={slides.length}
          deckTitle={titulo || "Deck"}
        />
      ))}
    </div>
  );
}
