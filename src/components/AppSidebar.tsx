import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  Tags,
  ToggleLeft,
  Layers,
  Image,
  Upload,
  Key,
  Shield,
  FileText,
  Settings,
  ChevronLeft,
  Users,
} from "lucide-react";

const navGroups = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Catalog",
    items: [
      { label: "Products", path: "/products", icon: Package },
      { label: "Attributes", path: "/attributes", icon: Tags },
      { label: "Options", path: "/options", icon: ToggleLeft },
      { label: "Variants", path: "/variants", icon: Layers },
      { label: "Assets", path: "/assets", icon: Image },
    ],
  },
  {
    label: "Data",
    items: [
      { label: "Imports", path: "/imports", icon: Upload },
      { label: "API Keys", path: "/api-keys", icon: Key },
    ],
  },
  {
    label: "Admin",
    items: [
      { label: "Permissions", path: "/permissions", icon: Shield },
      { label: "Members", path: "/members", icon: Users },
      { label: "Audit Logs", path: "/audit-logs", icon: FileText },
      { label: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={cn(
        "flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-200 shrink-0",
        collapsed ? "w-14" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="h-14 flex items-center px-3 border-b border-sidebar-border">
        <Link to="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
          <div className="h-7 w-7 rounded-md bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold text-xs shrink-0">
            S
          </div>
          {!collapsed && <span className="font-semibold text-sidebar-accent-foreground text-sm tracking-tight">Sellufy</span>}
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 px-2 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4">
            {!collapsed && (
              <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = location.pathname === item.path || 
                  (item.path !== "/dashboard" && location.pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                        : "text-sidebar-muted hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/50"
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="h-10 flex items-center justify-center border-t border-sidebar-border text-sidebar-muted hover:text-sidebar-accent-foreground transition-colors"
      >
        <ChevronLeft className={cn("h-3.5 w-3.5 transition-transform", collapsed && "rotate-180")} />
      </button>
    </aside>
  );
}
