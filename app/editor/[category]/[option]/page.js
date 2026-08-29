"use client";

import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";
import AssetForm from "@/components/AssetForm";
import { findOption, emptyDataFor } from "@/lib/assets";
import { buildFilename } from "@/lib/naming";
import { exportNodeAsPng, exportNodeAsPdf, exportNodesAsMultiPagePdf } from "@/lib/export";
import { TEMPLATES } from "@/components/templates/registry";

const PREVIEW_MAX_WIDTH = 460;
const PREVIEW_MAX_HEIGHT = 620;

export default function EditorPage() {
  const { category, option: optionId } = useParams();
  const option = findOption(category, optionId);
  const [data, setData] = useState(() => (option ? emptyDataFor(option) : {}));
  const [exporting, setExporting] = useState(false);
  const nodeRef = useRef(null);
  const slideRefs = useRef({});
  const [naturalHeight, setNaturalHeight] = useState(null);
  const isGrowable = category === "landing";

  useEffect(() => {
    if (!isGrowable || !nodeRef.current) return;
    const el = nodeRef.current;
    const measure = () => setNaturalHeight(el.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isGrowable, data]);

  const titleField = useMemo(() => {
    if (!option) return "titulo";
    return option.fields.find((f) => f.key === "titulo" || f.key === "quote")?.key || option.fields[0]?.key;
  }, [option]);

  if (!option) {
    return (
      <Shell eyebrow="Error" title="Pieza no encontrada" back="/">
        <p style={{ color: "var(--muted)", fontSize: 13 }}>
          Esa combinación no existe. <Link href="/" style={{ color: "var(--mint)" }}>Volver al inicio</Link>.
        </p>
      </Shell>
    );
  }

  const Template = TEMPLATES[option.template];
  const effectiveHeight = isGrowable && naturalHeight ? naturalHeight : option.canvas.h;
  const scale = Math.min(
    PREVIEW_MAX_WIDTH / option.canvas.w,
    isGrowable ? 1 : PREVIEW_MAX_HEIGHT / option.canvas.h,
    1
  );

  async function handleExport() {
    setExporting(true);
    try {
      const titleValue = typeof data[titleField] === "string" ? data[titleField] : "";
      if (option.export === "png") {
        const filename = buildFilename({ categoryId: category, optionId, title: titleValue, extension: "png" });
        await exportNodeAsPng(nodeRef.current, filename);
      } else if (option.export === "pdf") {
        const filename = buildFilename({ categoryId: category, optionId, title: titleValue, extension: "pdf" });
        await exportNodeAsPdf(nodeRef.current, filename, { canvas: option.canvas });
      } else if (option.export === "pdf-multi") {
        const filename = buildFilename({ categoryId: category, optionId, title: titleValue, extension: "pdf" });
        const nodes = Object.keys(slideRefs.current)
          .sort((a, b) => Number(a) - Number(b))
          .map((k) => slideRefs.current[k])
          .filter(Boolean);
        await exportNodesAsMultiPagePdf(nodes, filename, { canvas: option.canvas });
      }
    } finally {
      setExporting(false);
    }
  }

  const isDeck = option.export === "pdf-multi";
  const backHref = category === "landing" ? "/" : `/${category}`;

  return (
    <Shell eyebrow={option.title} title="Cargá el contenido y mirá la vista previa" subtitle={option.subtitle} back={backHref}>
      <div
        style={{
          width: "100%",
          maxWidth: 1120,
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
          gap: 24,
          alignItems: "start",
        }}
      >
        {/* FORM */}
        <div
          style={{
            background: "var(--paper)",
            border: "1px solid var(--mist)",
            borderRadius: "var(--r-card)",
            padding: 24,
            boxShadow: "var(--shadow-card)",
          }}
        >
          <AssetForm option={option} data={data} onChange={setData} />

          <button
            onClick={handleExport}
            disabled={exporting}
            style={{
              marginTop: 24,
              width: "100%",
              padding: "12px 16px",
              background: "var(--ink)",
              color: "#fff",
              border: "none",
              borderRadius: "var(--r-btn)",
              fontSize: 14,
              fontWeight: 500,
              cursor: exporting ? "default" : "pointer",
              opacity: exporting ? 0.6 : 1,
              boxShadow: "var(--shadow-sm)",
            }}
          >
            {exporting
              ? "Generando…"
              : `Descargar ${option.export.startsWith("pdf") ? "PDF" : "PNG"}`}
          </button>
        </div>

        {/* PREVIEW */}
        <div
          style={{
            background: "#fafafa",
            border: "1px solid var(--mist)",
            borderRadius: "var(--r-card)",
            padding: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              fontSize: 10,
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              color: "var(--subtle)",
              alignSelf: "flex-start",
            }}
          >
            Vista previa {isDeck ? `(${(data.slides || []).length} slides)` : ""}
          </div>

          {isDeck ? (
            <div
              style={{
                width: option.canvas.w * scale,
                maxHeight: 640,
                overflowY: "auto",
                boxShadow: "var(--shadow-card)",
                borderRadius: 6,
              }}
            >
              <div
                style={{
                  width: option.canvas.w * scale,
                  height:
                    ((data.slides || []).length * option.canvas.h +
                      Math.max(0, (data.slides || []).length - 1) * 20) *
                    scale,
                }}
              >
                <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
                  <TEMPLATES.DeckCorto
                    data={data}
                    canvas={option.canvas}
                    registerRef={(idx, node) => {
                      slideRefs.current[idx] = node;
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div
              style={{
                width: option.canvas.w * scale,
                height: effectiveHeight * scale,
                maxHeight: isGrowable ? 640 : undefined,
                overflow: isGrowable ? "hidden auto" : "hidden",
                boxShadow: "var(--shadow-card)",
                borderRadius: 6,
              }}
            >
              <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
                <Template ref={nodeRef} data={data} canvas={option.canvas} />
              </div>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
