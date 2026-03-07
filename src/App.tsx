import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";

// Auth pages
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import SetupPage from "@/pages/SetupPage";
import WorkspaceSelectorPage from "@/pages/WorkspaceSelectorPage";

// Dashboard pages
import DashboardPage from "@/pages/DashboardPage";
import ProductsPage from "@/pages/ProductsPage";
import ProductDetailPage from "@/pages/ProductDetailPage";
import AttributesPage from "@/pages/AttributesPage";
import OptionsPage from "@/pages/OptionsPage";
import VariantsPage from "@/pages/VariantsPage";
import AssetsPage from "@/pages/AssetsPage";
import ImportsPage from "@/pages/ImportsPage";
import ApiKeysPage from "@/pages/ApiKeysPage";
import PermissionsPage from "@/pages/PermissionsPage";
import MembersPage from "@/pages/MembersPage";
import AuditLogsPage from "@/pages/AuditLogsPage";
import SettingsPage from "@/pages/SettingsPage";
import ProfilePage from "@/pages/ProfilePage";

import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/setup" element={<SetupPage />} />
          <Route path="/workspaces" element={<WorkspaceSelectorPage />} />

          {/* App routes */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/attributes" element={<AttributesPage />} />
            <Route path="/options" element={<OptionsPage />} />
            <Route path="/variants" element={<VariantsPage />} />
            <Route path="/assets" element={<AssetsPage />} />
            <Route path="/imports" element={<ImportsPage />} />
            <Route path="/api-keys" element={<ApiKeysPage />} />
            <Route path="/permissions" element={<PermissionsPage />} />
            <Route path="/members" element={<MembersPage />} />
            <Route path="/audit-logs" element={<AuditLogsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
