"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Shell from "@/components/Shell";
import { findCategory } from "@/lib/assets";
import { notFound } from "next/navigation";

export default function CategoryPage() {
  const { category } = useParams();
  const cat = findCategory(category);

  if (!cat) {
    return (
      <Shell eyebrow="Error" title="Categoría no encontrada" back="/">
        <p style={{ color: "var(--muted)", fontSize: 13 }}>
          Esa categoría no existe. <Link href="/" style={{ color: "var(--mint)" }}>Volver al inicio</Link>.
        </p>
      </Shell>
    );
  }

  return (
    <Shell eyebrow={cat.title} title={`Elegí el tipo de pieza`} subtitle={cat.subtitle} back="/">
      <div
        style={{
          width: "100%",
          maxWidth: 1120,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 16,
        }}
      >
        {cat.options.map((opt) => (
          <Link
            key={opt.id}
            href={`/editor/${cat.id}/${opt.id}`}
            className="option-card"
            style={{
              background: "var(--paper)",
              border: "1px solid var(--mist)",
              borderRadius: "var(--r-card)",
              padding: "22px",
              boxShadow: "var(--shadow-card)",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", letterSpacing: -0.15 }}>
              {opt.title}
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{opt.subtitle}</div>
            <div
              style={{
                marginTop: 10,
                display: "inline-flex",
                alignSelf: "flex-start",
                fontSize: 10,
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                padding: "3px 8px",
                borderRadius: "var(--r-tag)",
                background: "var(--mint-10)",
                color: "var(--mint)",
              }}
            >
              {opt.export.replace("-multi", "")}
            </div>
          </Link>
        ))}
      </div>
    </Shell>
  );
}
