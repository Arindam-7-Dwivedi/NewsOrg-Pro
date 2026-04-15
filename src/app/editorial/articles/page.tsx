"use client";

import { useEffect, useState } from "react";
import { Plus, MessageSquare } from "lucide-react";
import { 
  getArticles, 
  getEmployees, 
  getEditions, 
  getCategories, 
  upsertArticle, 
  deleteArticle 
} from "@/app/actions";
import { DataTable } from "@/components/DataTable";
import { GenericModal } from "@/components/GenericModal";

export default function ArticlesPage() {
  const [data, setData] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [editions, setEditions] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [formData, setFormData] = useState({ 
    id: "", title: "", context: "", publishDate: "", empId: "", editionId: "", categoryId: "" 
  });

  const fetchData = async () => {
    setLoading(true);
    const [artRes, empRes, edRes, catRes] = await Promise.all([
      getArticles(), 
      getEmployees(), 
      getEditions(), 
      getCategories()
    ]);
    setData(artRes.data);
    setEmployees(empRes.data);
    setEditions(edRes.data);
    setCategories(catRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({ id: "", title: "", context: "", publishDate: "", empId: "", editionId: "", categoryId: "" });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditItem(item);
    setFormData({ 
      id: item.articleId.toString(), 
      title: item.title,
      context: item.context,
      publishDate: item.publishDate.split('T')[0],
      empId: item.empId.toString(),
      editionId: item.editionId.toString(),
      categoryId: item.categoryId.toString()
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure? This will remove the article from its edition.")) return;
    const res = await deleteArticle(id);
    if (res.success) fetchData();
    else alert(res.error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (formData.id) fd.append("id", formData.id);
    fd.append("title", formData.title);
    fd.append("context", formData.context);
    fd.append("publishDate", formData.publishDate);
    fd.append("empId", formData.empId);
    fd.append("editionId", formData.editionId);
    fd.append("categoryId", formData.categoryId);

    const res = await upsertArticle(fd);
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
            <MessageSquare className="text-blue-500" />
            Articles Registry
          </h1>
          <p className="text-muted">Draft and manage articles across all active editions.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} /> Add Article
        </button>
      </header>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <DataTable
          data={data}
          idField="articleId"
          columns={[
            { header: "ID", accessor: "articleId" },
            { header: "Title", accessor: "title", className: "font-semibold" },
            { header: "Date", accessor: (item: any) => new Date(item.publishDate).toLocaleDateString() },
            { header: "Category", accessor: "categoryName" },
            { header: "Author", accessor: "authorName" },
            { header: "Edition", accessor: (item: any) => `${item.editionCity} Edition` },
          ]}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      <GenericModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editItem ? "Edit Article" : "Add Article"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        fields={[
          { name: "title", label: "Article Title", type: "text", required: true },
          { name: "context", label: "Article Content", type: "textarea", required: true },
          { name: "publishDate", label: "Publish Date", type: "date", required: true },
          { 
            name: "empId", 
            label: "Author (Employee)", 
            type: "select", 
            required: true,
            options: employees.map(e => ({ label: e.name, value: e.empId }))
          },
          { 
            name: "editionId", 
            label: "Assign to Edition", 
            type: "select", 
            required: true,
            options: editions.map(ed => ({ label: `${ed.city} (${new Date(ed.editionDate).toLocaleDateString()})`, value: ed.editionId }))
          },
          { 
            name: "categoryId", 
            label: "Category", 
            type: "select", 
            required: true,
            options: categories.map(c => ({ label: c.categoryName, value: c.categoryId }))
          },
        ]}
      />
    </div>
  );
}
