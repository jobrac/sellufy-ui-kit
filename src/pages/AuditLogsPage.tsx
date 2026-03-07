import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { SearchInput } from "@/components/SearchInput";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface AuditLog {
  timestamp: string;
  actor: string;
  action: string;
  resource: string;
  resourceId: string;
}

const mockData: AuditLog[] = [
  { timestamp: "2026-03-07 14:23:01", actor: "john@acme.com", action: "product.created", resource: "Product", resourceId: "prod_12345" },
  { timestamp: "2026-03-07 14:15:42", actor: "system", action: "import.completed", resource: "Import", resourceId: "imp_67890" },
  { timestamp: "2026-03-07 13:58:19", actor: "sarah@acme.com", action: "variant.updated", resource: "Variant", resourceId: "var_11111" },
  { timestamp: "2026-03-07 12:30:55", actor: "mike@acme.com", action: "asset.uploaded", resource: "Asset", resourceId: "ast_22222" },
  { timestamp: "2026-03-07 11:05:33", actor: "john@acme.com", action: "apikey.created", resource: "ApiKey", resourceId: "key_33333" },
  { timestamp: "2026-03-06 16:45:12", actor: "sarah@acme.com", action: "product.updated", resource: "Product", resourceId: "prod_44444" },
  { timestamp: "2026-03-06 14:20:08", actor: "john@acme.com", action: "member.invited", resource: "Member", resourceId: "usr_55555" },
];

const columns: DataTableColumn<AuditLog>[] = [
  { key: "timestamp", header: "Timestamp", render: (r) => <code className="text-mono text-xs">{r.timestamp}</code> },
  { key: "actor", header: "Actor", render: (r) => <span className="font-medium">{r.actor}</span> },
  { key: "action", header: "Action", render: (r) => <code className="text-mono text-xs bg-muted px-1.5 py-0.5 rounded">{r.action}</code> },
  { key: "resource", header: "Resource" },
  { key: "resourceId", header: "Resource ID", render: (r) => <code className="text-mono text-xs">{r.resourceId}</code> },
];

export default function AuditLogsPage() {
  const [search, setSearch] = useState("");

  const filtered = mockData.filter(
    (l) => l.actor.includes(search) || l.action.includes(search) || l.resource.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Audit Logs" description="Track all actions in your workspace." />

      <div className="flex items-center gap-3 mb-4">
        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by actor, action..."
          containerClassName="max-w-sm"
        />
        <Select>
          <SelectTrigger className="w-40"><SelectValue placeholder="All actions" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All actions</SelectItem>
            <SelectItem value="created">Created</SelectItem>
            <SelectItem value="updated">Updated</SelectItem>
            <SelectItem value="deleted">Deleted</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable columns={columns} data={filtered} />
    </div>
  );
}
