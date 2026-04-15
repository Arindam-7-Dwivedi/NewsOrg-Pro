"use client";

import { useEffect, useState } from "react";
import { Plus, Tag } from "lucide-react";
import { getCategories, upsertCategory, deleteCategory } from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function CategoriesPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", categoryName: "" });

  const fetchData = async () => {
    setLoading(true);
    const res = await getCategories();
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", categoryName: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ id: item.categoryId.toString(), categoryName: item.categoryName });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? Articles in this category will be affected.")) return;
    const res = await deleteCategory(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("categoryName", formData.categoryName);

    const res = await upsertCategory(fd);
    if (res.success) {
      setModalOpen(false);
      fetchData();
    } else {
      alert(res.error);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <header className="header-actions">
        <div>
          <h1 style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Tag className="text-blue-500" />
            Editorial Categories
          </h1>
          <p className="text-muted">Manage article categories for your newspapers.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Category
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="categoryId"
          columns={[
            { header: "ID", accessor: "categoryId" },
            { header: "Category Name", accessor: "categoryName", className: "font-semibold" },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Category" : "Add Category"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "categoryName", label: "Category Name", type: "text", required: true },
        ]}
      />
    </div>
  );
}
