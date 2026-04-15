"use client";

import { X } from "lucide-react";

interface Field {
  name: string;
  label: string;
  type: "text" | "number" | "date" | "select" | "textarea";
  required?: boolean;
  options?: { label: string; value: any }[]; // For select type
}

interface GenericModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  fields: Field[];
  formData: any;
  setFormData: (data: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading?: boolean;
}

export function GenericModal({
  isOpen,
  onClose,
  title,
  fields,
  formData,
  setFormData,
  onSubmit,
  loading
}: GenericModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ marginBottom: 0 }}>{title}</h2>
          <button className="btn" style={{ padding: "0.2rem", background: "transparent" }} onClick={onClose}>
            <X size={20} color="var(--text-muted)" />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div style={{ maxHeight: "60vh", overflowY: "auto", paddingRight: "0.5rem" }}>
            {fields.map((field) => (
              <div className="form-group" key={field.name}>
                <label>{field.label}</label>
                {field.type === "select" ? (
                  <select
                    className="form-control"
                    value={formData[field.name] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                    required={field.required}
                  >
                    <option value="" style={{ color: "black" }}>Select {field.label}...</option>
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value} style={{ color: "black" }}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    className="form-control"
                    rows={4}
                    value={formData[field.name] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                    required={field.required}
                  />
                ) : (
                  <input
                    type={field.type}
                    className="form-control"
                    value={formData[field.name] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                    required={field.required}
                  />
                ) }
              </div>
            ))}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : "Save Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
