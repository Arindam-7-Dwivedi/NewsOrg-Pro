"use client";

import { useEffect, useState } from "react";
import { Plus, DollarSign } from "lucide-react";
import { getAdvertisers, upsertAdvertiser, deleteAdvertiser } from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function AdvertisersPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", name: "", contactNo: "" });

  const fetchData = async () => {
    setLoading(true);
    const res = await getAdvertisers();
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", name: "", contactNo: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ id: item.advertiserId.toString(), name: item.name, contactNo: item.contactNo });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This will affect advertisements from this advertiser.")) return;
    const res = await deleteAdvertiser(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("name", formData.name);
    fd.append("contactNo", formData.contactNo);

    const res = await upsertAdvertiser(fd);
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
            <DollarSign className="text-blue-500" />
            Advertiser Registry
          </h1>
          <p className="text-muted">Manage your business partners and advertisement clients.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Advertiser
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="advertiserId"
          columns={[
            { header: "ID", accessor: "advertiserId" },
            { header: "Name", accessor: "name", className: "font-semibold" },
            { header: "Contact Number", accessor: "contactNo" },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Advertiser" : "Add Advertiser"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "name", label: "Business Name", type: "text", required: true },
          { name: "contactNo", label: "Contact Phone/Email", type: "text", required: true },
        ]}
      />
    </div>
  );
}
