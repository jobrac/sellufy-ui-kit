import { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface Attribute {
  name: string;
  type: string;
  options: number;
  usage: number;
}

const mockData: Attribute[] = [
  { name: "Color", type: "Select", options: 12, usage: 45 },
  { name: "Size", type: "Select", options: 8, usage: 38 },
  { name: "Material", type: "Text", options: 0, usage: 22 },
  { name: "Weight", type: "Number", options: 0, usage: 15 },
  { name: "Brand", type: "Text", options: 0, usage: 50 },
];

const columns: DataTableColumn<Attribute>[] = [
  { key: "name", header: "Name", sortable: true, render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "type", header: "Type", sortable: true },
  { key: "options", header: "Options" },
  { key: "usage", header: "Usage Count", sortable: true },
];

export default function AttributesPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Attributes" description="Define product attributes.">
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4 mr-2" /> Create Attribute</Button>
      </PageHeader>
      <DataTable
        columns={columns}
        data={mockData}
        actions={[
          { label: "Edit", onClick: () => {} },
          { label: "Delete", onClick: (r) => toast.success(`Deleted ${r.name}`), variant: "destructive" },
        ]}
        emptyTitle="No attributes"
        emptyDescription="Create your first attribute."
      />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Create Attribute</DialogTitle></DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2"><Label>Name</Label><Input placeholder="e.g. Color" /></div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Text</SelectItem>
                  <SelectItem value="number">Number</SelectItem>
                  <SelectItem value="select">Select</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => { setOpen(false); toast.success("Attribute created"); }}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
