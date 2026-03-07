import { PageHeader } from "@/components/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { toast } from "sonner";

const roles = [
  { name: "Admin", policies: 12, members: 3 },
  { name: "Editor", policies: 8, members: 5 },
  { name: "Viewer", policies: 3, members: 12 },
];

const groups = [
  { name: "Engineering", members: 8, role: "Editor" },
  { name: "Marketing", members: 5, role: "Viewer" },
  { name: "Management", members: 3, role: "Admin" },
];

const assignments = [
  { user: "john@acme.com", role: "Admin", group: "Management", workspace: "Acme Corp" },
  { user: "sarah@acme.com", role: "Editor", group: "Engineering", workspace: "Acme Corp" },
  { user: "mike@acme.com", role: "Viewer", group: "Marketing", workspace: "Acme Corp" },
];

export default function PermissionsPage() {
  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Permissions" description="Manage roles, groups, and assignments." />

      <Tabs defaultValue="roles">
        <TabsList>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="groups">Groups</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="mt-6">
          <div className="flex justify-end mb-4">
            <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Create Role</Button>
          </div>
          <DataTable
            columns={[
              { key: "name", header: "Role", render: (r: any) => <span className="font-medium">{r.name}</span> },
              { key: "policies", header: "Policies" },
              { key: "members", header: "Members" },
            ]}
            data={roles}
            actions={[
              { label: "Edit", onClick: () => {} },
              { label: "Delete", onClick: (r: any) => toast.success(`Deleted ${r.name}`), variant: "destructive" },
            ]}
          />
        </TabsContent>

        <TabsContent value="groups" className="mt-6">
          <div className="flex justify-end mb-4">
            <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Create Group</Button>
          </div>
          <DataTable
            columns={[
              { key: "name", header: "Group", render: (r: any) => <span className="font-medium">{r.name}</span> },
              { key: "members", header: "Members" },
              { key: "role", header: "Default Role" },
            ]}
            data={groups}
            actions={[{ label: "Edit", onClick: () => {} }]}
          />
        </TabsContent>

        <TabsContent value="assignments" className="mt-6">
          <DataTable
            columns={[
              { key: "user", header: "User", render: (r: any) => <span className="font-medium">{r.user}</span> },
              { key: "role", header: "Role" },
              { key: "group", header: "Group" },
              { key: "workspace", header: "Workspace" },
            ]}
            data={assignments}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
