"use client";

import { Edit2, Trash2 } from "lucide-react";

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onEdit: (item: T) => void;
  onDelete: (id: any) => void;
  idField: keyof T;
  emptyMessage?: string;
}

export function DataTable<T>({ 
  data, 
  columns, 
  onEdit, 
  onDelete, 
  idField,
  emptyMessage = "No records found."
}: DataTableProps<T>) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} className={col.className}>{col.header}</th>
            ))}
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} style={{ textAlign: "center", color: "var(--text-muted)", padding: "3rem" }}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((item, rowIdx) => (
              <tr key={String(item[idField]) || rowIdx}>
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className={col.className}>
                    {typeof col.accessor === "function" 
                      ? col.accessor(item) 
                      : (item[col.accessor] as React.ReactNode)}
                  </td>
                ))}
                <td style={{ textAlign: "right" }}>
                  <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
                    <button 
                      className="btn" 
                      style={{ padding: "0.4rem", background: "rgba(255,255,255,0.05)" }}
                      onClick={() => onEdit(item)}
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      className="btn btn-danger" 
                      style={{ padding: "0.4rem" }}
                      onClick={() => onDelete(item[idField])}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
