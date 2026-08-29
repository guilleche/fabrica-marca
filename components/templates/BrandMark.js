// Placeholder brand mark — swap for the real logo file once available.
export default function BrandMark({ size = 28, light = false }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: light ? "rgba(255,255,255,0.16)" : "var(--mint)",
        border: light ? "1px solid rgba(255,255,255,0.3)" : "none",
        flexShrink: 0,
      }}
    />
  );
}
