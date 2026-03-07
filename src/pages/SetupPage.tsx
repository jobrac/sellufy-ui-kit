import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Loader2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Create Account", "Create Workspace", "Ready"];

export default function SetupPage() {
  const [currentStep, setCurrentStep] = useState(1); // Start at workspace step (account already created)
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCurrentStep(2);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-12 justify-center">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">S</div>
          <span className="font-semibold tracking-tight">Sellufy</span>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={cn(
                "h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium transition-all",
                i < currentStep ? "bg-success text-success-foreground" :
                i === currentStep ? "bg-primary text-primary-foreground" :
                "bg-muted text-muted-foreground"
              )}>
                {i < currentStep ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={cn("w-12 h-0.5", i < currentStep ? "bg-success" : "bg-muted")} />
              )}
            </div>
          ))}
        </div>

        {currentStep === 1 && (
          <div className="animate-fade-in">
            <h1 className="text-heading-l text-center mb-2">Create your workspace</h1>
            <p className="text-body text-muted-foreground text-center mb-8">Set up your first workspace to organize products.</p>
            <form onSubmit={handleCreateWorkspace} className="space-y-4">
              <div className="space-y-2">
                <Label>Workspace Name</Label>
                <Input placeholder="e.g. Acme Corp" required />
              </div>
              <div className="space-y-2">
                <Label>Logo (optional)</Label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors">
                  <Upload className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Drop your logo here or click to upload</p>
                </div>
              </div>
              <Button className="w-full" disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                Create Workspace
              </Button>
            </form>
          </div>
        )}

        {currentStep === 2 && (
          <div className="animate-fade-in text-center">
            <div className="h-16 w-16 rounded-full bg-success-muted flex items-center justify-center mx-auto mb-6">
              <Check className="h-8 w-8 text-success" />
            </div>
            <h1 className="text-heading-l mb-2">You're all set!</h1>
            <p className="text-body text-muted-foreground mb-8">Your workspace is ready. Start adding products.</p>
            <Button className="w-full" onClick={() => navigate("/dashboard")}>Go to Dashboard</Button>
          </div>
        )}
      </div>
    </div>
  );
}
