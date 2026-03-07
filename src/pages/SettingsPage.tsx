import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function SettingsPage() {
  return (
    <div className="max-w-2xl animate-fade-in">
      <PageHeader title="Settings" description="Manage workspace settings." />

      <div className="space-y-8">
        <section className="space-y-4">
          <h3 className="text-heading-m">General</h3>
          <div className="rounded-lg border bg-card shadow-card p-6 space-y-4">
            <div className="space-y-2">
              <Label>Workspace Name</Label>
              <Input defaultValue="Acme Corp" />
            </div>
            <div className="space-y-2">
              <Label>Workspace Slug</Label>
              <Input defaultValue="acme-corp" />
            </div>
            <Button onClick={() => toast.success("Settings saved")}>Save Changes</Button>
          </div>
        </section>

        <Separator />

        <section className="space-y-4">
          <h3 className="text-heading-m">Danger Zone</h3>
          <div className="rounded-lg border border-destructive/30 bg-destructive-muted p-6 space-y-3">
            <p className="text-sm font-medium">Delete Workspace</p>
            <p className="text-body text-muted-foreground">This action is irreversible. All data will be permanently deleted.</p>
            <Button variant="destructive" size="sm">Delete Workspace</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
