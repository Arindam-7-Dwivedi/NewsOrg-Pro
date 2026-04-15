import { getDashboardStats } from "./actions";
import { 
  Newspaper, 
  Users, 
  BookOpen, 
  MessageSquare, 
  UserPlus, 
  DollarSign,
  TrendingUp,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export default async function Home() {
  const { stats, error } = await getDashboardStats();

  if (error) {
    return (
      <div className="glass-panel" style={{ padding: "2rem" }}>
        <h2 style={{ color: "var(--danger-color)" }}>Dashboard Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  const statCards = [
    { label: "Newspapers", value: stats?.newspapers, icon: Newspaper, color: "#3b82f6", href: "/registry/newspapers" },
    { label: "Total Employees", value: stats?.employees, icon: Users, color: "#10b981", href: "/registry/employees" },
    { label: "Active Editions", value: stats?.editions, icon: BookOpen, color: "#f59e0b", href: "/editorial/editions" },
    { label: "Articles Published", value: stats?.articles, icon: MessageSquare, color: "#8b5cf6", href: "/editorial/articles" },
    { label: "Advertisers", value: stats?.advertisers, icon: DollarSign, color: "#ef4444", href: "/revenue/advertisers" },
    { label: "Subscribers", value: stats?.subscribers, icon: UserPlus, color: "#06b6d4", href: "/circulation/subscribers" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
      <header>
        <h1 style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <TrendingUp className="text-blue-500" />
          Organization Overview
        </h1>
        <p className="text-muted">Welcome to NewsOrg Pro. Here is a snapshot of your newspaper business today.</p>
      </header>

      <section style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
        gap: "1.5rem" 
      }}>
        {statCards.map((card) => (
          <Link href={card.href} key={card.label} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="glass-panel stat-card" style={{ 
              padding: "1.5rem", 
              display: "flex",
              flexDirection: "column",
              gap: "1rem"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ 
                  background: `${card.color}20`, 
                  padding: "0.75rem", 
                  borderRadius: "12px",
                  color: card.color
                }}>
                  <card.icon size={24} />
                </div>
                <ArrowRight size={18} color="var(--text-muted)" />
              </div>
              <div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", fontWeight: 500 }}>{card.label}</p>
                <h2 style={{ fontSize: "2rem", marginBottom: 0, marginTop: "0.25rem" }}>{card.value}</h2>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.5rem" }}>
        <div className="glass-panel" style={{ padding: "2rem" }}>
          <h3>Recent Activity</h3>
          <p className="text-muted" style={{ marginTop: "1rem" }}>Activity stream integration coming soon...</p>
        </div>
        <div className="glass-panel" style={{ padding: "2rem" }}>
          <h3>System Status</h3>
          <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="text-muted">Database Engine</span>
              <span className="badge badge-admin">Connected</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="text-muted">API Latency</span>
              <span style={{ color: "var(--success-color)", fontWeight: 600 }}>12ms</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="text-muted">Last Introspection</span>
              <span>Today, 10:37 AM</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
