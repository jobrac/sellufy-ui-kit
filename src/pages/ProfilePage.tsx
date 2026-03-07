import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function ProfilePage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl animate-fade-in">
      <PageHeader title="Profile" description="Manage your account." />

      <div className="rounded-lg border bg-card shadow-card p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
            <User className="h-8 w-8 text-muted-foreground" />
          </div>
          <Button variant="outline" size="sm">Change Avatar</Button>
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input defaultValue="John Doe" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input defaultValue="john@acme.com" type="email" />
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={() => toast.success("Profile updated")}>Update Profile</Button>
          <Button variant="outline" onClick={() => navigate("/login")}>Logout</Button>
        </div>
      </div>
    </div>
  );
}
