"use client";

import { useEffect, useState } from "react";
import { Plus, UserPlus } from "lucide-react";
import { 
  getSubscribers, 
  getEditions, 
  getDistributions, 
  upsertSubscriber, 
  deleteSubscriber 
} from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function SubscribersPage() {
  const [data, setData] = useState<any[]>([]);
  const [editions, setEditions] = useState<any[]>([]);
  const [distributions, setDistributions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", name: "", address: "", editionId: "", distId: "" });

  const fetchData = async () => {
    setLoading(true);
    const [subRes, edRes, distRes] = await Promise.all([getSubscribers(), getEditions(), getDistributions()]);
    setData(subRes.data);
    setEditions(edRes.data);
    setDistributions(distRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", name: "", address: "", editionId: "", distId: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ 
      id: item.subscriberId.toString(), 
      name: item.name,
      address: item.address,
      editionId: item.editionId.toString(),
      distId: item.distId.toString()
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This will remove the subscriber record.")) return;
    const res = await deleteSubscriber(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("name", formData.name);
    fd.append("address", formData.address);
    fd.append("editionId", formData.editionId);
    fd.append("distId", formData.distId);

    const res = await upsertSubscriber(fd);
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
            <UserPlus className="text-blue-500" />
            Subscriber Registry
          </h1>
          <p className="text-muted">Manage your organization's subscriber base and delivery details.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Subscriber
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="subscriberId"
          columns={[
            { header: "ID", accessor: "subscriberId" },
            { header: "Name", accessor: "name", className: "font-semibold" },
            { header: "Address", accessor: "address" },
            { header: "Edition", accessor: (item: any) => `${item.editionCity} Edition` },
            { header: "Distribution Area", accessor: "distributionArea" },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Subscriber" : "Add Subscriber"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "name", label: "Subscriber Name", type: "text", required: true },
          { name: "address", label: "Delivery Address", type: "textarea", required: true },
          { 
            name: "editionId", 
            label: "Allocated Edition", 
            type: "select", 
            required: true,
            options: editions.map(ed => ({ label: `${ed.city} (${new Date(ed.editionDate).toLocaleDateString()})`, value: ed.editionId }))
          },
          { 
            name: "distId", 
            label: "Distribution Area", 
            type: "select", 
            required: true,
            options: distributions.map(d => ({ label: d.area, value: d.distId }))
          },
        ]}
      />
    </div>
  );
}
