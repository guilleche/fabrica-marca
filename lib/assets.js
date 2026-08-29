// Registry of every asset the factory can produce.
// Each option declares its form fields, canvas size (for PNG) and export kind.

export const CATEGORIES = [
  {
    id: "redes-sociales",
    title: "Redes Sociales",
    subtitle: "Piezas cuadradas, banners e historias listas para publicar",
    icon: "ti-photo",
    options: [
      {
        id: "post-cuadrado",
        title: "Post cuadrado",
        subtitle: "1080 × 1080 · feed",
        template: "PostCuadrado",
        export: "png",
        canvas: { w: 1080, h: 1080 },
        fields: [
          { key: "eyebrow", label: "Etiqueta (opcional)", type: "text", placeholder: "Novedad" },
          { key: "titulo", label: "Título", type: "textarea", placeholder: "El titular de tu post", required: true },
          { key: "texto", label: "Texto de apoyo", type: "textarea", placeholder: "Una línea de contexto o resultado" },
          { key: "imagen", label: "Imagen (opcional)", type: "image" },
        ],
      },
      {
        id: "quote-card",
        title: "Quote card",
        subtitle: "1080 × 1080 · testimonio o frase",
        template: "QuoteCard",
        export: "png",
        canvas: { w: 1080, h: 1080 },
        fields: [
          { key: "quote", label: "Frase / cita", type: "textarea", placeholder: "“Resultado o testimonio destacado”", required: true },
          { key: "autor", label: "Autor", type: "text", placeholder: "Nombre, cargo" },
          { key: "imagen", label: "Foto (opcional)", type: "image" },
        ],
      },
      {
        id: "banner-horizontal",
        title: "Banner horizontal",
        subtitle: "1200 × 628 · LinkedIn / web",
        template: "BannerHorizontal",
        export: "png",
        canvas: { w: 1200, h: 628 },
        fields: [
          { key: "titulo", label: "Título", type: "textarea", placeholder: "Título del banner", required: true },
          { key: "texto", label: "Texto de apoyo", type: "text", placeholder: "Subtítulo breve" },
          { key: "cta", label: "Call to action", type: "text", placeholder: "Agendá una llamada" },
          { key: "imagen", label: "Imagen (opcional)", type: "image" },
        ],
      },
      {
        id: "historia-vertical",
        title: "Historia vertical",
        subtitle: "1080 × 1920 · Instagram / WhatsApp Status",
        template: "HistoriaVertical",
        export: "png",
        canvas: { w: 1080, h: 1920 },
        fields: [
          { key: "eyebrow", label: "Etiqueta (opcional)", type: "text", placeholder: "Nuevo" },
          { key: "titulo", label: "Título", type: "textarea", placeholder: "Título de la historia", required: true },
          { key: "texto", label: "Texto de apoyo", type: "textarea", placeholder: "Detalle breve" },
          { key: "cta", label: "Call to action", type: "text", placeholder: "Deslizá para más" },
          { key: "imagen", label: "Imagen (opcional)", type: "image" },
        ],
      },
    ],
  },
  {
    id: "comercial",
    title: "Comercial",
    subtitle: "Ofertas y one-pagers para enviar a clientes",
    icon: "ti-file-invoice",
    options: [
      {
        id: "oferta-comercial",
        title: "Oferta / propuesta comercial",
        subtitle: "PDF · A4",
        template: "OfertaComercial",
        export: "pdf",
        canvas: { w: 794, h: 1123 },
        fields: [
          { key: "titulo", label: "Título de la propuesta", type: "text", placeholder: "Propuesta comercial", required: true },
          { key: "cliente", label: "Cliente", type: "text", placeholder: "Nombre del cliente / empresa" },
          { key: "resumen", label: "Resumen ejecutivo", type: "textarea", placeholder: "Qué resuelve esta propuesta" },
          {
            key: "items",
            label: "Ítems incluidos",
            type: "list",
            itemLabel: "Ítem",
            minItems: 1,
            maxItems: 8,
            itemFields: [
              { key: "label", label: "Nombre", type: "text", placeholder: "Servicio" },
              { key: "detail", label: "Detalle", type: "text", placeholder: "Qué incluye" },
            ],
          },
          { key: "precio", label: "Precio / inversión", type: "text", placeholder: "USD 1.500" },
          { key: "validez", label: "Validez de la oferta", type: "text", placeholder: "Válida por 15 días" },
        ],
      },
      {
        id: "one-pager",
        title: "One-pager de servicio",
        subtitle: "PDF · A4",
        template: "OnePager",
        export: "pdf",
        canvas: { w: 794, h: 1123 },
        fields: [
          { key: "titulo", label: "Título del servicio", type: "text", placeholder: "Nombre del servicio", required: true },
          { key: "subtitulo", label: "Subtítulo", type: "text", placeholder: "Una línea de propuesta de valor" },
          { key: "descripcion", label: "Descripción", type: "textarea", placeholder: "Qué es y para quién es" },
          {
            key: "datos_clave",
            label: "Datos clave",
            type: "list",
            itemLabel: "Dato",
            minItems: 1,
            maxItems: 6,
            itemFields: [
              { key: "valor", label: "Valor", type: "text", placeholder: "90%" },
              { key: "descripcion", label: "Descripción", type: "text", placeholder: "de mejora en X" },
            ],
          },
          { key: "cta", label: "Call to action", type: "text", placeholder: "Agendá una demo" },
        ],
      },
    ],
  },
  {
    id: "presentaciones",
    title: "Presentaciones",
    subtitle: "Deck corto y portada listos para exportar",
    icon: "ti-presentation",
    options: [
      {
        id: "portada",
        title: "Portada de presentación",
        subtitle: "PDF · 16:9",
        template: "Portada",
        export: "pdf",
        canvas: { w: 1280, h: 720 },
        fields: [
          { key: "titulo", label: "Título", type: "text", placeholder: "Título de la presentación", required: true },
          { key: "subtitulo", label: "Subtítulo", type: "text", placeholder: "De qué se trata" },
          { key: "autor", label: "Autor / equipo", type: "text", placeholder: "Tu nombre" },
          { key: "fecha", label: "Fecha", type: "text", placeholder: "Agosto 2026" },
        ],
      },
      {
        id: "deck-corto",
        title: "Deck corto (5-8 slides)",
        subtitle: "PDF · 16:9 multipágina",
        template: "DeckCorto",
        export: "pdf-multi",
        canvas: { w: 1280, h: 720 },
        fields: [
          { key: "titulo", label: "Título del deck", type: "text", placeholder: "Título del deck", required: true },
          {
            key: "slides",
            label: "Slides",
            type: "list",
            itemLabel: "Slide",
            minItems: 5,
            maxItems: 8,
            itemFields: [
              { key: "titulo", label: "Título del slide", type: "text", placeholder: "Título" },
              { key: "bullets", label: "Bullets (uno por línea)", type: "textarea", placeholder: "Punto 1\nPunto 2\nPunto 3" },
            ],
          },
        ],
      },
    ],
  },
];

export const LANDING_ASSET = {
  id: "landing-campania",
  title: "Landing de campaña",
  subtitle: "Página de aterrizaje para una campaña puntual",
  template: "LandingCampania",
  export: "png",
  canvas: { w: 1280, h: 2400 },
  fields: [
    { key: "eyebrow", label: "Etiqueta (opcional)", type: "text", placeholder: "Campaña" },
    { key: "titulo", label: "Título principal", type: "textarea", placeholder: "Título de la campaña", required: true },
    { key: "subtitulo", label: "Subtítulo", type: "textarea", placeholder: "Propuesta de valor en una línea" },
    { key: "cta", label: "Call to action", type: "text", placeholder: "Quiero sumarme" },
    { key: "imagen", label: "Imagen hero (opcional)", type: "image" },
    {
      key: "secciones",
      label: "Secciones de contenido",
      type: "list",
      itemLabel: "Sección",
      minItems: 1,
      maxItems: 4,
      itemFields: [
        { key: "titulo", label: "Título", type: "text", placeholder: "Beneficio o punto clave" },
        { key: "texto", label: "Texto", type: "textarea", placeholder: "Desarrollo breve" },
      ],
    },
  ],
};

export function findCategory(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId);
}

export function findOption(categoryId, optionId) {
  if (categoryId === "landing") return LANDING_ASSET;
  const cat = findCategory(categoryId);
  return cat?.options.find((o) => o.id === optionId);
}

export function emptyDataFor(option) {
  const data = {};
  for (const f of option.fields) {
    if (f.type === "list") {
      data[f.key] = Array.from({ length: f.minItems || 1 }, () => {
        const item = {};
        for (const sf of f.itemFields) item[sf.key] = "";
        return item;
      });
    } else {
      data[f.key] = "";
    }
  }
  return data;
}
