"use client";

import { useEffect, useState } from "react";
import { Plus, Megaphone } from "lucide-react";
import { getAdvertisements, getAdvertisers, getEditions, upsertAdvertisement, deleteAdvertisement } from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function AdsPage() {
  const [data, setData] = useState<any[]>([]);
  const [advertisers, setAdvertisers] = useState<any[]>([]);
  const [editions, setEditions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", adType: "", cost: "", editionId: "", advertiserId: "" });

  const fetchData = async () => {
    setLoading(true);
    const [adRes, advRes, edRes] = await Promise.all([getAdvertisements(), getAdvertisers(), getEditions()]);
    setData(adRes.data);
    setAdvertisers(advRes.data);
    setEditions(edRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", adType: "", cost: "", editionId: "", advertiserId: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ 
      id: item.adId.toString(), 
      adType: item.adType,
      cost: item.cost,
      editionId: item.editionId.toString(),
      advertiserId: item.advertiserId.toString()
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This will remove the advertisement record.")) return;
    const res = await deleteAdvertisement(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("adType", formData.adType);
    fd.append("cost", formData.cost);
    fd.append("editionId", formData.editionId);
    fd.append("advertiserId", formData.advertiserId);

    const res = await upsertAdvertisement(fd);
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
            <Megaphone className="text-blue-500" />
            Advertisement Slots
          </h1>
          <p className="text-muted">Manage ad space allocation and revenue across your editions.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Advertisement
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="adId"
          columns={[
            { header: "ID", accessor: "adId" },
            { header: "Type", accessor: "adType", className: "font-semibold" },
            { header: "Cost", accessor: (item: any) => `$${Number(item.cost).toLocaleString()}` },
            { header: "Advertiser", accessor: "advertiserName" },
            { header: "Edition", accessor: (item: any) => `${item.editionCity} Edition` },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Advertisement" : "Add Advertisement"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "adType", label: "Ad Type/Position", type: "text", required: true },
          { name: "cost", label: "Ad Revenue (Cost)", type: "number", required: true },
          { 
            name: "advertiserId", 
            label: "Advertiser", 
            type: "select", 
            required: true,
            options: advertisers.map(a => ({ label: a.name, value: a.advertiserId }))
          },
          { 
            name: "editionId", 
            label: "Edition", 
            type: "select", 
            required: true,
            options: editions.map(ed => ({ label: `${ed.city} (${new Date(ed.editionDate).toLocaleDateString()})`, value: ed.editionId }))
          },
        ]}
      />
    </div>
  );
}
