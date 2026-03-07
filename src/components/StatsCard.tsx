import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsCardProps {
  title: string;
  value?: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  loading?: boolean;
  className?: string;
}

export function StatsCard({ title, value, change, changeType = "neutral", icon: Icon, loading = false, className }: StatsCardProps) {
  return (
    <div className={cn("rounded-lg border bg-card p-5 shadow-card", className)}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-caption font-medium">{title}</p>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      {loading ? (
        <div className="space-y-2">
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-3 w-28" />
        </div>
      ) : (
        <div>
          <p className="text-heading-l">{value ?? "—"}</p>
          {change && (
            <p className={cn("text-xs mt-1", {
              "text-success": changeType === "positive",
              "text-destructive": changeType === "negative",
              "text-muted-foreground": changeType === "neutral",
            })}>
              {change}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
