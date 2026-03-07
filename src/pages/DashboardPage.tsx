import { useState } from "react";
import { Package, Layers, Image, Upload, Activity, ArrowRight, Plus, FileUp, Clock, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

// --- Mock data ---
const recentImports = [
  { file: "spring_catalog.csv", status: "completed" as const, records: 1243, created: "Mar 6, 2026 · 10:24 AM" },
  { file: "accessories_v2.csv", status: "processing" as const, records: 456, created: "Mar 6, 2026 · 9:12 AM" },
  { file: "footwear_q1.csv", status: "failed" as const, records: 0, created: "Mar 5, 2026 · 4:55 PM" },
  { file: "electronics.csv", status: "completed" as const, records: 892, created: "Mar 5, 2026 · 2:30 PM" },
  { file: "home_goods.csv", status: "completed" as const, records: 2105, created: "Mar 4, 2026 · 11:00 AM" },
];

const recentActivity = [
  { action: "Product created", resource: "Nike Air Max 90", actor: "John D.", time: "2 min ago" },
  { action: "Import completed", resource: "spring_catalog.csv", actor: "System", time: "15 min ago" },
  { action: "Variant updated", resource: "Red / XL", actor: "Sarah K.", time: "1 hour ago" },
  { action: "Asset uploaded", resource: "hero-banner.jpg", actor: "Mike R.", time: "3 hours ago" },
  { action: "API key created", resource: "staging-key", actor: "John D.", time: "5 hours ago" },
  { action: "Product updated", resource: "Adidas Ultraboost", actor: "Sarah K.", time: "6 hours ago" },
  { action: "Member invited", resource: "alex@acme.com", actor: "John D.", time: "8 hours ago" },
  { action: "Import started", resource: "accessories_v2.csv", actor: "System", time: "9 hours ago" },
  { action: "Role assigned", resource: "Editor → Sarah K.", actor: "John D.", time: "1 day ago" },
  { action: "Product deleted", resource: "Discontinued SKU-412", actor: "Mike R.", time: "1 day ago" },
];

const statusConfig = {
  completed: { variant: "success" as const, icon: CheckCircle2, label: "Completed" },
  processing: { variant: "warning" as const, icon: Clock, label: "Processing" },
  failed: { variant: "danger" as const, icon: XCircle, label: "Failed" },
};

// Toggle this to preview empty / loading states
const SHOW_EMPTY = false;
const SHOW_LOADING = false;

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl animate-fade-in space-y-6">
      {/* Header with quick actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading-l">Dashboard</h1>
          <p className="text-caption mt-0.5">Overview of your product catalog.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate("/assets")}>
            <FileUp className="h-3.5 w-3.5 mr-1.5" /> Upload Asset
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate("/imports")}>
            <Upload className="h-3.5 w-3.5 mr-1.5" /> Import CSV
          </Button>
          <Button size="sm" onClick={() => navigate("/products/new")}>
            <Plus className="h-3.5 w-3.5 mr-1.5" /> Create Product
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Products" value="1,284" change="+12% from last month" changeType="positive" icon={Package} loading={SHOW_LOADING} />
        <StatsCard title="Total Variants" value="4,521" change="+8% from last month" changeType="positive" icon={Layers} loading={SHOW_LOADING} />
        <StatsCard title="Total Assets" value="892" change="+3% from last month" changeType="positive" icon={Image} loading={SHOW_LOADING} />
        <StatsCard title="Recent Imports" value="23" change="2 processing" changeType="neutral" icon={Upload} loading={SHOW_LOADING} />
      </div>

      {/* Two-column: Recent Imports + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Recent Imports — wider */}
        <div className="lg:col-span-3 rounded-lg border bg-card shadow-card">
          <div className="px-4 py-3 border-b flex items-center justify-between">
            <h3 className="text-sm font-semibold">Recent Imports</h3>
            <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => navigate("/imports")}>
              View all <ArrowRight className="h-3 w-3 ml-1" />
            </Button>
          </div>

          {SHOW_LOADING ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-4 w-12 ml-auto" />
                </div>
              ))}
            </div>
          ) : SHOW_EMPTY ? (
            <div className="p-8">
              <EmptyState
                title="No imports yet"
                description="Import your first CSV to populate your catalog."
                actionLabel="Import CSV"
                onAction={() => navigate("/imports")}
              />
            </div>
          ) : (
            <div className="divide-y">
              {recentImports.map((item, i) => {
                const cfg = statusConfig[item.status];
                return (
                  <div
                    key={i}
                    className="flex items-center gap-4 px-4 py-2.5 hover:bg-muted/50 transition-colors cursor-pointer text-sm"
                    onClick={() => navigate("/imports")}
                  >
                    <span className="font-medium truncate min-w-0 flex-1">{item.file}</span>
                    <StatusBadge variant={cfg.variant} className="shrink-0">
                      <cfg.icon className="h-3 w-3 mr-1" />
                      {cfg.label}
                    </StatusBadge>
                    <span className="text-muted-foreground tabular-nums w-16 text-right shrink-0">
                      {item.records > 0 ? item.records.toLocaleString() : "—"}
                    </span>
                    <span className="text-muted-foreground text-xs w-40 text-right shrink-0 hidden xl:block">
                      {item.created}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Activity — narrower */}
        <div className="lg:col-span-2 rounded-lg border bg-card shadow-card">
          <div className="px-4 py-3 border-b flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-muted-foreground" />
              <h3 className="text-sm font-semibold">Recent Activity</h3>
            </div>
            <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => navigate("/audit-logs")}>
              View all <ArrowRight className="h-3 w-3 ml-1" />
            </Button>
          </div>

          {SHOW_LOADING ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <div className="space-y-1 flex-1">
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-2.5 w-20" />
                  </div>
                </div>
              ))}
            </div>
          ) : SHOW_EMPTY ? (
            <div className="p-8">
              <EmptyState
                title="No activity yet"
                description="Activity will appear here as your team works."
              />
            </div>
          ) : (
            <div className="divide-y">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 px-4 py-2.5">
                  <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-medium text-muted-foreground mt-0.5 shrink-0">
                    {item.actor.split(" ").map(w => w[0]).join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] leading-snug">
                      <span className="font-medium">{item.action}</span>
                      <span className="text-muted-foreground"> · {item.resource}</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {item.actor} · {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
