"use client";

import { useEffect, useState } from "react";
import { Plus, Users } from "lucide-react";
import { getEmployees, getNewspapers, upsertEmployee, deleteEmployee } from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function EmployeesPage() {
  const [data, setData] = useState<any[]>([]);
  const [newspapers, setNewspapers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ id: "", name: "", role: "", salary: "", newspaperId: "" });

  const fetchData = async () => {
    setLoading(true);
    const [empRes, newsRes] = await Promise.all([getEmployees(), getNewspapers()]);
    setData(empRes.data);
    setNewspapers(newsRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", name: "", role: "", salary: "", newspaperId: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ 
      id: item.empId.toString(), 
      name: item.name, 
      role: item.role, 
      salary: item.salary,
      newspaperId: item.newspaperId.toString()
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This will remove the employee from your records.")) return;
    const res = await deleteEmployee(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("name", formData.name);
    fd.append("role", formData.role);
    fd.append("salary", formData.salary);
    fd.append("newspaperId", formData.newspaperId);

    const res = await upsertEmployee(fd);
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
            <Users className="text-blue-500" />
            Employee Registry
          </h1>
          <p className="text-muted">Manage your organization's human resources and assignments.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Employee
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="empId"
          columns={[
            { header: "ID", accessor: "empId" },
            { header: "Name", accessor: "name", className: "font-semibold" },
            { header: "Role", accessor: "role" },
            { header: "Salary", accessor: (item: any) => `$${Number(item.salary).toLocaleString()}` },
            { header: "Newspaper", accessor: "newspaperName" },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Employee" : "Add Employee"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "name", label: "Full Name", type: "text", required: true },
          { name: "role", label: "Role", type: "text", required: true },
          { name: "salary", label: "Monthly Salary", type: "number", required: true },
          { 
            name: "newspaperId", 
            label: "Assign to Newspaper", 
            type: "select", 
            required: true,
            options: newspapers.map(n => ({ label: n.name, value: n.newspaperId }))
          },
        ]}
      />
    </div>
  );
}
