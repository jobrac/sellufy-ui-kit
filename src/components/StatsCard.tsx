import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  className?: string;
}

export function StatsCard({ title, value, change, changeType = "neutral", icon: Icon, className }: StatsCardProps) {
  return (
    <div className={cn("rounded-lg border bg-card p-6 shadow-card animate-fade-in", className)}>
      <div className="flex items-center justify-between">
        <p className="text-caption">{title}</p>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="mt-3">
        <p className="text-heading-l">{value}</p>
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
    </div>
  );
}
