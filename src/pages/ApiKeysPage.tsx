import { useState } from "react";
import { Plus, Copy, Eye, EyeOff } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface ApiKey {
  name: string;
  role: string;
  key: string;
  created: string;
  lastUsed: string;
}

const mockData: ApiKey[] = [
  { name: "Production", role: "Admin", key: "sk_live_...3f8a", created: "Jan 5, 2026", lastUsed: "2 min ago" },
  { name: "Staging", role: "Read-only", key: "sk_test_...9b2c", created: "Feb 10, 2026", lastUsed: "1 day ago" },
  { name: "CI/CD Pipeline", role: "Write", key: "sk_test_...7d4e", created: "Mar 1, 2026", lastUsed: "5 hours ago" },
];

const columns: DataTableColumn<ApiKey>[] = [
  { key: "name", header: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "role", header: "Role" },
  { key: "key", header: "Key", render: (r) => <code className="text-mono bg-muted px-2 py-0.5 rounded text-xs">{r.key}</code> },
  { key: "created", header: "Created" },
  { key: "lastUsed", header: "Last Used" },
];

export default function ApiKeysPage() {
  const [open, setOpen] = useState(false);
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  const handleCreate = () => {
    setGeneratedKey("sk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6");
  };

  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="API Keys" description="Manage API keys for external integrations.">
        <Button onClick={() => { setOpen(true); setGeneratedKey(null); }}><Plus className="h-4 w-4 mr-2" /> Create Key</Button>
      </PageHeader>
      <DataTable
        columns={columns}
        data={mockData}
        actions={[
          { label: "Rotate", onClick: (r) => toast.success(`Rotated ${r.name}`) },
          { label: "Revoke", onClick: (r) => toast.success(`Revoked ${r.name}`), variant: "destructive" },
        ]}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{generatedKey ? "API Key Generated" : "Create API Key"}</DialogTitle></DialogHeader>
          {generatedKey ? (
            <div className="py-4 space-y-3">
              <p className="text-sm text-muted-foreground">Copy this key now. You won't be able to see it again.</p>
              <div className="flex items-center gap-2 bg-muted rounded-md p-3">
                <code className="text-mono text-xs flex-1 break-all">{generatedKey}</code>
                <Button variant="ghost" size="icon" onClick={() => { navigator.clipboard.writeText(generatedKey); toast.success("Copied"); }}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 py-4">
              <div className="space-y-2"><Label>Name</Label><Input placeholder="e.g. Production" /></div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="write">Write</SelectItem>
                    <SelectItem value="read">Read-only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            {generatedKey ? (
              <Button onClick={() => setOpen(false)}>Done</Button>
            ) : (
              <>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={handleCreate}>Generate Key</Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
