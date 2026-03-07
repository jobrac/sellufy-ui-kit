import { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface Member {
  user: string;
  role: string;
  status: "active" | "pending";
  joined: string;
}

const mockData: Member[] = [
  { user: "john@acme.com", role: "Admin", status: "active", joined: "Jan 5, 2026" },
  { user: "sarah@acme.com", role: "Editor", status: "active", joined: "Feb 10, 2026" },
  { user: "mike@acme.com", role: "Viewer", status: "active", joined: "Feb 15, 2026" },
  { user: "lisa@acme.com", role: "Editor", status: "pending", joined: "Mar 1, 2026" },
];

const columns: DataTableColumn<Member>[] = [
  { key: "user", header: "User", render: (r) => <span className="font-medium">{r.user}</span> },
  { key: "role", header: "Role" },
  {
    key: "status",
    header: "Status",
    render: (r) => <StatusBadge variant={r.status === "active" ? "success" : "warning"}>{r.status}</StatusBadge>,
  },
  { key: "joined", header: "Joined" },
];

export default function MembersPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Members" description="Manage workspace members.">
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4 mr-2" /> Invite Member</Button>
      </PageHeader>
      <DataTable
        columns={columns}
        data={mockData}
        actions={[
          { label: "Change role", onClick: () => {} },
          { label: "Remove", onClick: (r) => toast.success(`Removed ${r.user}`), variant: "destructive" },
        ]}
      />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Invite Member</DialogTitle></DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2"><Label>Email</Label><Input placeholder="user@example.com" type="email" /></div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => { setOpen(false); toast.success("Invitation sent"); }}>Send Invite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
