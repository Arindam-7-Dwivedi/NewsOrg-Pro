"use client";

import { useEffect, useState } from "react";
import { Plus, CreditCard } from "lucide-react";
import { getSubscriptions, getSubscribers, upsertSubscription, deleteSubscription } from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function SubscriptionsPage() {
  const [data, setData] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", planType: "", duration: "", subscriberId: "" });

  const fetchData = async () => {
    setLoading(true);
    const [subnRes, subrRes] = await Promise.all([getSubscriptions(), getSubscribers()]);
    setData(subnRes.data);
    setSubscribers(subrRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", planType: "", duration: "", subscriberId: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ 
      id: item.subscriptionId.toString(), 
      planType: item.planType,
      duration: item.duration,
      subscriberId: item.subscriberId.toString()
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This will cancel the subscription record.")) return;
    const res = await deleteSubscription(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("planType", formData.planType);
    fd.append("duration", formData.duration);
    fd.append("subscriberId", formData.subscriberId);

    const res = await upsertSubscription(fd);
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
            <CreditCard className="text-blue-500" />
            Active Subscriptions
          </h1>
          <p className="text-muted">Monitor and manage billing plans for your subscriber base.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Subscription
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="subscriptionId"
          columns={[
            { header: "ID", accessor: "subscriptionId" },
            { header: "Subscriber", accessor: "subscriberName", className: "font-semibold" },
            { header: "Plan Type", accessor: "planType" },
            { header: "Duration", accessor: "duration" },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Subscription" : "Add Subscription"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { 
            name: "subscriberId", 
            label: "Subscriber", 
            type: "select", 
            required: true,
            options: subscribers.map(s => ({ label: s.name, value: s.subscriberId }))
          },
          { name: "planType", label: "Plan Name (e.g. Premium)", type: "text", required: true },
          { name: "duration", label: "Duration (e.g. 1 Year)", type: "text", required: true },
        ]}
      />
    </div>
  );
}
