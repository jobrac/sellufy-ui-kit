import { Plus } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { toast } from "sonner";

interface Variant {
  name: string;
  options: string;
  product: string;
  updated: string;
}

const mockData: Variant[] = [
  { name: "White / US 9", options: "Color: White, Size: US 9", product: "Nike Air Max 90", updated: "2 hours ago" },
  { name: "Black / US 10", options: "Color: Black, Size: US 10", product: "Nike Air Max 90", updated: "5 hours ago" },
  { name: "Blue / M", options: "Color: Blue, Size: M", product: "Adidas Ultraboost", updated: "1 day ago" },
  { name: "Red / L", options: "Color: Red, Size: L", product: "Puma RS-X", updated: "2 days ago" },
  { name: "Green / S", options: "Color: Green, Size: S", product: "New Balance 574", updated: "3 days ago" },
];

const columns: DataTableColumn<Variant>[] = [
  { key: "name", header: "Variant Name", sortable: true, render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "options", header: "Options" },
  { key: "product", header: "Product", sortable: true },
  { key: "updated", header: "Updated", sortable: true },
];

export default function VariantsPage() {
  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Variants" description="Manage product variants.">
        <Button><Plus className="h-4 w-4 mr-2" /> Create Variant</Button>
      </PageHeader>
      <DataTable
        columns={columns}
        data={mockData}
        actions={[
          { label: "Edit", onClick: () => {} },
          { label: "Delete", onClick: (r) => toast.success(`Deleted ${r.name}`), variant: "destructive" },
        ]}
        selectable
      />
    </div>
  );
}
