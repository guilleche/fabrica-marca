"use client";

import { toPng } from "html-to-image";
import jsPDF from "jspdf";

function triggerDownload(url, filename) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export async function exportNodeAsPng(node, filename, { pixelRatio = 2 } = {}) {
  const dataUrl = await toPng(node, { pixelRatio, cacheBust: true });
  triggerDownload(dataUrl, filename);
}

export async function exportNodeAsPdf(node, filename, { canvas }) {
  const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true });
  const pdf = new jsPDF({
    orientation: canvas.w >= canvas.h ? "landscape" : "portrait",
    unit: "px",
    format: [canvas.w, canvas.h],
  });
  pdf.addImage(dataUrl, "PNG", 0, 0, canvas.w, canvas.h);
  pdf.save(filename);
}

export async function exportNodesAsMultiPagePdf(nodes, filename, { canvas }) {
  const pdf = new jsPDF({
    orientation: canvas.w >= canvas.h ? "landscape" : "portrait",
    unit: "px",
    format: [canvas.w, canvas.h],
  });
  for (let i = 0; i < nodes.length; i++) {
    const dataUrl = await toPng(nodes[i], { pixelRatio: 2, cacheBust: true });
    if (i > 0) pdf.addPage([canvas.w, canvas.h], canvas.w >= canvas.h ? "landscape" : "portrait");
    pdf.addImage(dataUrl, "PNG", 0, 0, canvas.w, canvas.h);
  }
  pdf.save(filename);
}
