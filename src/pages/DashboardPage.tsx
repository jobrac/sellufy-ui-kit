import { Package, Layers, Image, Upload, Activity, ArrowRight, Plus } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { useNavigate } from "react-router-dom";

const recentActivity = [
  { action: "Product created", resource: "Nike Air Max 90", user: "John D.", time: "2 min ago" },
  { action: "Import completed", resource: "spring_catalog.csv", user: "System", time: "15 min ago" },
  { action: "Variant updated", resource: "Red / XL", user: "Sarah K.", time: "1 hour ago" },
  { action: "Asset uploaded", resource: "hero-banner.jpg", user: "Mike R.", time: "3 hours ago" },
  { action: "API key created", resource: "staging-key", user: "John D.", time: "5 hours ago" },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Dashboard" description="Overview of your product information.">
        <Button onClick={() => navigate("/products/new")}>
          <Plus className="h-4 w-4 mr-2" /> New Product
        </Button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Products" value="1,284" change="+12% from last month" changeType="positive" icon={Package} />
        <StatsCard title="Total Variants" value="4,521" change="+8% from last month" changeType="positive" icon={Layers} />
        <StatsCard title="Total Assets" value="892" change="+3% from last month" changeType="positive" icon={Image} />
        <StatsCard title="Recent Imports" value="23" change="2 processing" changeType="neutral" icon={Upload} />
      </div>

      {/* Activity feed */}
      <div className="rounded-lg border bg-card shadow-card">
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-heading-m">Recent Activity</h3>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("/audit-logs")}>
            View all <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
        <div className="divide-y">
          {recentActivity.map((item, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                  {item.user.split(" ").map(w => w[0]).join("")}
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-medium">{item.action}</span>
                    <span className="text-muted-foreground"> — {item.resource}</span>
                  </p>
                  <p className="text-caption">{item.user} · {item.time}</p>
                </div>
              </div>
              <StatusBadge variant="neutral">{item.action.split(" ")[1]}</StatusBadge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
