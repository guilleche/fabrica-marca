"use client";

const labelStyle = {
  fontSize: 10,
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.07em",
  color: "var(--subtle)",
  marginBottom: 5,
  display: "block",
};

const inputStyle = {
  width: "100%",
  padding: "8px 10px",
  border: "1px solid var(--cloud)",
  borderRadius: "var(--r-input)",
  fontSize: 13,
  color: "var(--ink)",
  background: "var(--paper)",
  outline: "none",
  letterSpacing: -0.13,
};

function TextField({ field, value, onChange }) {
  return (
    <input
      type="text"
      style={inputStyle}
      placeholder={field.placeholder}
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function TextAreaField({ field, value, onChange }) {
  return (
    <textarea
      rows={field.key === "bullets" ? 4 : 3}
      style={{ ...inputStyle, resize: "vertical", lineHeight: 1.5 }}
      placeholder={field.placeholder}
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function ImageField({ value, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => onChange(reader.result);
          reader.readAsDataURL(file);
        }}
        style={{ fontSize: 12 }}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          style={{
            fontSize: 11,
            color: "var(--muted)",
            background: "transparent",
            border: "1px solid var(--cloud)",
            borderRadius: "var(--r-btn)",
            padding: "4px 8px",
            cursor: "pointer",
          }}
        >
          Quitar
        </button>
      )}
    </div>
  );
}

function ListField({ field, value, onChange }) {
  const items = value || [];

  function updateItem(idx, key, val) {
    const next = items.map((it, i) => (i === idx ? { ...it, [key]: val } : it));
    onChange(next);
  }

  function addItem() {
    if (items.length >= (field.maxItems || 99)) return;
    const blank = {};
    for (const sf of field.itemFields) blank[sf.key] = "";
    onChange([...items, blank]);
  }

  function removeItem(idx) {
    if (items.length <= (field.minItems || 0)) return;
    onChange(items.filter((_, i) => i !== idx));
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            border: "1px solid var(--mist)",
            borderRadius: "var(--r-input)",
            padding: 10,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            background: "#fafafa",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 500, color: "var(--muted)" }}>
              {field.itemLabel} {idx + 1}
            </span>
            {items.length > (field.minItems || 0) && (
              <button
                type="button"
                onClick={() => removeItem(idx)}
                style={{ fontSize: 11, color: "var(--urgencia)", background: "none", border: "none", cursor: "pointer" }}
              >
                Quitar
              </button>
            )}
          </div>
          {field.itemFields.map((sf) => (
            <div key={sf.key}>
              <label style={labelStyle}>{sf.label}</label>
              {sf.type === "textarea" ? (
                <TextAreaField field={sf} value={item[sf.key]} onChange={(v) => updateItem(idx, sf.key, v)} />
              ) : (
                <TextField field={sf} value={item[sf.key]} onChange={(v) => updateItem(idx, sf.key, v)} />
              )}
            </div>
          ))}
        </div>
      ))}
      {items.length < (field.maxItems || 99) && (
        <button
          type="button"
          onClick={addItem}
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: "var(--mint)",
            background: "var(--mint-07)",
            border: "1px solid var(--mint-border)",
            borderRadius: "var(--r-btn)",
            padding: "7px 10px",
            cursor: "pointer",
            alignSelf: "flex-start",
          }}
        >
          + Agregar {field.itemLabel?.toLowerCase()}
        </button>
      )}
    </div>
  );
}

export default function AssetForm({ option, data, onChange }) {
  function setField(key, value) {
    onChange({ ...data, [key]: value });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {option.fields.map((field) => (
        <div key={field.key}>
          <label style={labelStyle}>
            {field.label}
            {field.required && <span style={{ color: "var(--urgencia)" }}> *</span>}
          </label>
          {field.type === "text" && (
            <TextField field={field} value={data[field.key]} onChange={(v) => setField(field.key, v)} />
          )}
          {field.type === "textarea" && (
            <TextAreaField field={field} value={data[field.key]} onChange={(v) => setField(field.key, v)} />
          )}
          {field.type === "image" && (
            <ImageField value={data[field.key]} onChange={(v) => setField(field.key, v)} />
          )}
          {field.type === "list" && (
            <ListField field={field} value={data[field.key]} onChange={(v) => setField(field.key, v)} />
          )}
        </div>
      ))}
    </div>
  );
}
