import { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { DataTable, DataTableColumn, DataTableAction } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { SearchInput } from "@/components/SearchInput";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface Product {
  id: string;
  name: string;
  variants: number;
  updated: string;
  status: "active" | "draft" | "archived";
}

const mockProducts: Product[] = [
  { id: "1", name: "Nike Air Max 90", variants: 12, updated: "2 hours ago", status: "active" },
  { id: "2", name: "Adidas Ultraboost", variants: 8, updated: "5 hours ago", status: "active" },
  { id: "3", name: "New Balance 574", variants: 6, updated: "1 day ago", status: "draft" },
  { id: "4", name: "Puma RS-X", variants: 4, updated: "2 days ago", status: "active" },
  { id: "5", name: "Reebok Classic", variants: 3, updated: "3 days ago", status: "archived" },
  { id: "6", name: "Converse Chuck 70", variants: 10, updated: "4 days ago", status: "active" },
  { id: "7", name: "Vans Old Skool", variants: 7, updated: "5 days ago", status: "draft" },
  { id: "8", name: "Jordan 1 Retro", variants: 15, updated: "1 week ago", status: "active" },
];

const columns: DataTableColumn<Product>[] = [
  {
    key: "name",
    header: "Product Name",
    sortable: true,
    render: (row) => <span className="font-medium">{row.name}</span>,
  },
  { key: "variants", header: "Variants", sortable: true },
  { key: "updated", header: "Updated", sortable: true },
  {
    key: "status",
    header: "Status",
    render: (row) => (
      <StatusBadge variant={row.status === "active" ? "success" : row.status === "draft" ? "warning" : "neutral"}>
        {row.status}
      </StatusBadge>
    ),
  },
];

export default function ProductsPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const actions: DataTableAction<Product>[] = [
    { label: "Edit", onClick: (row) => navigate(`/products/${row.id}`) },
    { label: "Delete", onClick: (row) => toast.success(`Deleted ${row.name}`), variant: "destructive" },
  ];

  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Products" description="Manage your product catalog.">
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Create Product
        </Button>
      </PageHeader>

      <div className="mb-4">
        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          containerClassName="max-w-sm"
        />
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        actions={actions}
        selectable
        emptyTitle="No products yet"
        emptyDescription="Create your first product to get started."
        emptyAction="Create Product"
        onEmptyAction={() => setCreateOpen(true)}
      />

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Product</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="product-name">Product Name</Label>
              <Input id="product-name" placeholder="e.g. Nike Air Max 90" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-desc">Description</Label>
              <Textarea id="product-desc" placeholder="Product description..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => { setCreateOpen(false); toast.success("Product created"); }}>
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
