import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plus, Users, Clock } from "lucide-react";

const workspaces = [
  { name: "Acme Corp", members: 8, lastActivity: "2 min ago", initial: "A" },
  { name: "Beta Store", members: 3, lastActivity: "1 hour ago", initial: "B" },
  { name: "Demo Workspace", members: 1, lastActivity: "3 days ago", initial: "D" },
];

export default function WorkspaceSelectorPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8">
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">S</div>
          <span className="font-semibold tracking-tight">Sellufy</span>
        </div>

        <h1 className="text-heading-l text-center mb-2">Select a workspace</h1>
        <p className="text-body text-muted-foreground text-center mb-8">Choose a workspace to continue.</p>

        <div className="space-y-3 mb-6">
          {workspaces.map((ws) => (
            <button
              key={ws.name}
              onClick={() => navigate("/dashboard")}
              className="w-full flex items-center gap-4 rounded-lg border bg-card shadow-card p-4 hover:ring-2 hover:ring-primary/50 transition-all text-left"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                {ws.initial}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{ws.name}</p>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-caption flex items-center gap-1"><Users className="h-3 w-3" /> {ws.members} members</span>
                  <span className="text-caption flex items-center gap-1"><Clock className="h-3 w-3" /> {ws.lastActivity}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <Button variant="outline" className="w-full" onClick={() => navigate("/setup")}>
          <Plus className="h-4 w-4 mr-2" /> Create Workspace
        </Button>
      </div>
    </div>
  );
}
