"use client";

import { useEffect, useState } from "react";
import { Plus, Newspaper } from "lucide-react";
import { getNewspapers, upsertNewspaper, deleteNewspaper } from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function NewspapersPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", name: "", language: "", publisher: "" });

  const fetchData = async () => {
    setLoading(true);
    const res = await getNewspapers();
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", name: "", language: "", publisher: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ 
      id: item.newspaperId.toString(), 
      name: item.name, 
      language: item.language, 
      publisher: item.publisher 
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This might affect editions and employees linked to this newspaper.")) return;
    const res = await deleteNewspaper(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("name", formData.name);
    fd.append("language", formData.language);
    fd.append("publisher", formData.publisher);

    const res = await upsertNewspaper(fd);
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
            <Newspaper className="text-blue-500" />
            Newspaper Registry
          </h1>
          <p className="text-muted">Manage the core newspapers in your organization.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Newspaper
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="newspaperId"
          columns={[
            { header: "ID", accessor: "newspaperId" },
            { header: "Name", accessor: "name", className: "font-semibold" },
            { header: "Language", accessor: "language" },
            { header: "Publisher", accessor: "publisher" },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Newspaper" : "Add Newspaper"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "name", label: "Newspaper Name", type: "text", required: true },
          { name: "language", label: "Language", type: "text", required: true },
          { name: "publisher", label: "Publisher", type: "text", required: true },
        ]}
      />
    </div>
  );
}
