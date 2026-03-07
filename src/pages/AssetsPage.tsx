import { Upload, Grid, List } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const mockAssets = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  name: `asset-${i + 1}.jpg`,
  type: "image/jpeg",
  size: `${Math.floor(Math.random() * 5 + 1)}MB`,
  product: i < 4 ? "Nike Air Max 90" : i < 8 ? "Adidas Ultraboost" : "Unattached",
}));

export default function AssetsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Assets" description="Manage media files and documents.">
        <div className="flex items-center gap-2">
          <div className="flex rounded-md border">
            <Button variant={view === "grid" ? "secondary" : "ghost"} size="sm" onClick={() => setView("grid")}>
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant={view === "list" ? "secondary" : "ghost"} size="sm" onClick={() => setView("list")}>
              <List className="h-4 w-4" />
            </Button>
          </div>
          <Button><Upload className="h-4 w-4 mr-2" /> Upload</Button>
        </div>
      </PageHeader>

      {view === "grid" ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {mockAssets.map((a) => (
            <div key={a.id} className="group rounded-lg border bg-card shadow-card overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all">
              <div className="aspect-square bg-muted flex items-center justify-center text-muted-foreground text-xs">
                Preview
              </div>
              <div className="p-2">
                <p className="text-xs font-medium truncate">{a.name}</p>
                <p className="text-caption">{a.size}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border bg-card shadow-card divide-y">
          {mockAssets.map((a) => (
            <div key={a.id} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded bg-muted flex items-center justify-center text-muted-foreground text-xs">IMG</div>
                <div>
                  <p className="text-sm font-medium">{a.name}</p>
                  <p className="text-caption">{a.size} · {a.product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
