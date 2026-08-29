import Link from "next/link";
import Shell from "@/components/Shell";
import { CATEGORIES, LANDING_ASSET } from "@/lib/assets";

function CategoryCard({ href, title, subtitle, count }) {
  return (
    <Link
      href={href}
      style={{
        background: "var(--paper)",
        border: "1px solid var(--mist)",
        borderRadius: "var(--r-card)",
        padding: "22px 22px",
        boxShadow: "var(--shadow-card)",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        transition: "border-color .12s, transform .12s",
      }}
      className="category-card"
    >
      <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", letterSpacing: -0.15 }}>{title}</div>
      <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.5 }}>{subtitle}</div>
      {typeof count === "number" && (
        <div
          style={{
            marginTop: 10,
            fontSize: 10,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--mint)",
          }}
        >
          {count} {count === 1 ? "opción" : "opciones"}
        </div>
      )}
    </Link>
  );
}

export default function Home() {
  return (
    <Shell
      eyebrow="Producción de marca"
      title="¿Qué querés generar hoy?"
      subtitle="Elegí una categoría, cargá el contenido y exportá la pieza con tu design system aplicado."
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1120,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 16,
        }}
      >
        {CATEGORIES.map((cat) => (
          <CategoryCard
            key={cat.id}
            href={`/${cat.id}`}
            title={cat.title}
            subtitle={cat.subtitle}
            count={cat.options.length}
          />
        ))}
        <CategoryCard
          href={`/editor/landing/${LANDING_ASSET.id}`}
          title={LANDING_ASSET.title}
          subtitle={LANDING_ASSET.subtitle}
        />
      </div>
    </Shell>
  );
}
