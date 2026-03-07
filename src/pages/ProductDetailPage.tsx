import { useParams, useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { ArrowLeft, Pencil, Trash2, Paperclip } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl animate-fade-in">
      <Button variant="ghost" size="sm" className="mb-4" onClick={() => navigate("/products")}>
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Products
      </Button>

      <PageHeader title="Nike Air Max 90" description={`Product ID: ${id}`}>
        <Button variant="outline" size="sm"><Pencil className="h-4 w-4 mr-1" /> Edit</Button>
        <Button variant="outline" size="sm"><Paperclip className="h-4 w-4 mr-1" /> Attach Asset</Button>
        <Button variant="destructive" size="sm" onClick={() => { toast.success("Product deleted"); navigate("/products"); }}>
          <Trash2 className="h-4 w-4 mr-1" /> Delete
        </Button>
      </PageHeader>

      <div className="flex items-center gap-2 mb-6">
        <StatusBadge variant="success">Active</StatusBadge>
        <span className="text-caption">Updated 2 hours ago</span>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="variants">Variants</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="rounded-lg border bg-card p-6 shadow-card space-y-4">
            <div>
              <p className="text-caption mb-1">Name</p>
              <p className="text-sm font-medium">Nike Air Max 90</p>
            </div>
            <div>
              <p className="text-caption mb-1">Description</p>
              <p className="text-sm text-muted-foreground">The Nike Air Max 90 stays true to its roots with the iconic Waffle sole and stitched overlays.</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-caption mb-1">Variants</p>
                <p className="text-sm font-medium">12</p>
              </div>
              <div>
                <p className="text-caption mb-1">Assets</p>
                <p className="text-sm font-medium">4</p>
              </div>
              <div>
                <p className="text-caption mb-1">Created</p>
                <p className="text-sm font-medium">Jan 15, 2026</p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="variants" className="mt-6">
          <div className="rounded-lg border bg-card shadow-card divide-y">
            {["White / US 9", "Black / US 10", "Red / US 11", "Blue / US 9"].map((v, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-3">
                <span className="text-sm font-medium">{v}</span>
                <StatusBadge variant="success">active</StatusBadge>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="assets" className="mt-6">
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-lg bg-muted border flex items-center justify-center text-muted-foreground text-sm">
                Image {i}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="mt-6">
          <div className="rounded-lg border bg-card shadow-card divide-y">
            {[
              { action: "Product updated", user: "John D.", time: "2 hours ago" },
              { action: "Variant added", user: "Sarah K.", time: "1 day ago" },
              { action: "Product created", user: "John D.", time: "2 weeks ago" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-medium">{item.action}</p>
                  <p className="text-caption">{item.user}</p>
                </div>
                <p className="text-caption">{item.time}</p>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
