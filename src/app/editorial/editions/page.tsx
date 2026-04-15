"use client";

import { useEffect, useState } from "react";
import { Plus, BookOpen } from "lucide-react";
import { getEditions, getNewspapers, upsertEdition, deleteEdition } from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function EditionsPage() {
  const [data, setData] = useState<any[]>([]);
  const [newspapers, setNewspapers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", editionDate: "", city: "", newspaperId: "" });

  const fetchData = async () => {
    setLoading(true);
    const [edRes, newsRes] = await Promise.all([getEditions(), getNewspapers()]);
    setData(edRes.data);
    setNewspapers(newsRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", editionDate: "", city: "", newspaperId: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ 
      id: item.editionId.toString(), 
      editionDate: item.editionDate.split('T')[0], // Handle ISO date
      city: item.city,
      newspaperId: item.newspaperId.toString()
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This will remove the entire edition and its associated content.")) return;
    const res = await deleteEdition(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("editionDate", formData.editionDate);
    fd.append("city", formData.city);
    fd.append("newspaperId", formData.newspaperId);

    const res = await upsertEdition(fd);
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
            <BookOpen className="text-blue-500" />
            Newspaper Editions
          </h1>
          <p className="text-muted">Schedule and manage physical/digital editions of your newspapers.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Edition
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="editionId"
          columns={[
            { header: "ID", accessor: "editionId" },
            { header: "Date", accessor: (item: any) => new Date(item.editionDate).toLocaleDateString() },
            { header: "City", accessor: "city", className: "font-semibold" },
            { header: "Newspaper", accessor: "newspaperName" },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Edition" : "Add Edition"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "editionDate", label: "Edition Date", type: "date", required: true },
          { name: "city", label: "Target City", type: "text", required: true },
          { 
            name: "newspaperId", 
            label: "Belongs to Newspaper", 
            type: "select", 
            required: true,
            options: newspapers.map(n => ({ label: n.name, value: n.newspaperId }))
          },
        ]}
      />
    </div>
  );
}
