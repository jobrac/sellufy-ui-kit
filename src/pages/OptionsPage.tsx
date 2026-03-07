import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const mockOptions = [
  { name: "Size", values: ["XS", "S", "M", "L", "XL", "XXL"] },
  { name: "Color", values: ["Red", "Blue", "Black", "White", "Green"] },
  { name: "Material", values: ["Cotton", "Polyester", "Leather", "Nylon"] },
];

export default function OptionsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Options" description="Manage product option types and values.">
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4 mr-2" /> Create Option</Button>
      </PageHeader>

      <div className="space-y-4">
        {mockOptions.map((opt) => (
          <div key={opt.name} className="rounded-lg border bg-card shadow-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-heading-m">{opt.name}</h3>
              <span className="text-caption">{opt.values.length} values</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {opt.values.map((v) => (
                <span key={v} className="inline-flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-xs font-medium">
                  {v}
                  <X className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-foreground" />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Create Option</DialogTitle></DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2"><Label>Option Name</Label><Input placeholder="e.g. Size" /></div>
            <div className="space-y-2"><Label>Values (comma-separated)</Label><Input placeholder="e.g. S, M, L, XL" /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => { setOpen(false); toast.success("Option created"); }}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
