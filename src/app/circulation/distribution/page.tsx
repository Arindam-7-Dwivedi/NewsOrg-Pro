"use client";

import { useEffect, useState } from "react";
import { Plus, MapPin } from "lucide-react";
import { getDistributions, upsertDistribution, deleteDistribution } from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function DistributionPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", area: "", copies: "" });

  const fetchData = async () => {
    setLoading(true);
    const res = await getDistributions();
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", area: "", copies: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ id: item.distId.toString(), area: item.area, copies: item.copies.toString() });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This will affect subscribers in this distribution area.")) return;
    const res = await deleteDistribution(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("area", formData.area);
    fd.append("copies", formData.copies);

    const res = await upsertDistribution(fd);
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
            <MapPin className="text-blue-500" />
            Distribution Areas
          </h1>
          <p className="text-muted">Manage regions and copy counts for physical circulation.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Area
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="distId"
          columns={[
            { header: "ID", accessor: "distId" },
            { header: "Area Name", accessor: "area", className: "font-semibold" },
            { header: "Total Copies", accessor: (item: any) => item.copies.toLocaleString() },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Distribution Area" : "Add Distribution Area"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "area", label: "Area Name/Region", type: "text", required: true },
          { name: "copies", label: "Number of Copies", type: "number", required: true },
        ]}
      />
    </div>
  );
}
