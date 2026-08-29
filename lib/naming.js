function slugShortTitle(title, maxWords = 4) {
  if (!title) return "sin-titulo";
  return title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .slice(0, maxWords)
    .join("-")
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 40) || "sin-titulo";
}

function todayStamp() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function buildFilename({ categoryId, optionId, title, extension }) {
  const parts = [categoryId, optionId, todayStamp(), slugShortTitle(title)];
  return `${parts.join("-")}.${extension}`;
}
