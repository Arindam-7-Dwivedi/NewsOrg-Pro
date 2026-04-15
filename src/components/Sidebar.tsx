"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Database, 
  LayoutDashboard, 
  Settings, 
  Newspaper, 
  Users, 
  BookOpen, 
  MessageSquare, 
  Tag, 
  DollarSign, 
  Megaphone, 
  UserPlus, 
  MapPin, 
  CreditCard 
} from "lucide-react";

const navGroups = [
  {
    label: "Main",
    items: [
      { name: "Dashboard", href: "/", icon: LayoutDashboard },
    ]
  },
  {
    label: "Registry",
    items: [
      { name: "Newspapers", href: "/registry/newspapers", icon: Newspaper },
      { name: "Employees", href: "/registry/employees", icon: Users },
    ]
  },
  {
    label: "Editorial",
    items: [
      { name: "Editions", href: "/editorial/editions", icon: BookOpen },
      { name: "Articles", href: "/editorial/articles", icon: MessageSquare },
      { name: "Categories", href: "/editorial/categories", icon: Tag },
    ]
  },
  {
    label: "Revenue",
    items: [
      { name: "Advertisers", href: "/revenue/advertisers", icon: DollarSign },
      { name: "Ads", href: "/revenue/ads", icon: Megaphone },
    ]
  },
  {
    label: "Circulation",
    items: [
      { name: "Subscribers", href: "/circulation/subscribers", icon: UserPlus },
      { name: "Distribution", href: "/circulation/distribution", icon: MapPin },
      { name: "Subscriptions", href: "/circulation/subscriptions", icon: CreditCard },
    ]
  }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Database size={28} className="text-blue-500" />
        <span>NewsOrg Pro</span>
      </div>
      
      <div className="nav-container" style={{ flex: 1, overflowY: "auto", paddingRight: "0.5rem" }}>
        {navGroups.map((group) => (
          <div key={group.label} style={{ marginBottom: "1.5rem" }}>
            <p style={{ 
              fontSize: "0.7rem", 
              textTransform: "uppercase", 
              color: "var(--text-muted)", 
              marginBottom: "0.5rem",
              paddingLeft: "1rem" 
            }}>
              {group.label}
            </p>
            <ul className="nav-menu">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link 
                      href={item.href} 
                      className={`nav-item ${isActive ? "active" : ""}`}
                    >
                      <item.icon size={18} />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ padding: "1rem", borderTop: "1px solid var(--surface-border)" }}>
        <button className="nav-item" style={{ width: "100%", background: "transparent", border: "none" }}>
          <Settings size={18} />
          Settings
        </button>
      </div>
    </aside>
  );
}
