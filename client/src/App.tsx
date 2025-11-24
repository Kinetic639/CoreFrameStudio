import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import ProductsPage from "@/pages/products";
import ClientsPage from "@/pages/clients";
import SuppliersPage from "@/pages/suppliers";
import ContactsPage from "@/pages/contacts";
import ProductDetailPage from "@/pages/product-detail";
import { AppShell } from "@/components/layout/app-shell";

function Router() {
  return (
    <AppShell>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/dashboard/start" component={Dashboard} />
        <Route path="/warehouse/products" component={ProductsPage} />
        <Route path="/warehouse/products/:id" component={ProductsPage} />
        <Route path="/dashboard/warehouse/products" component={ProductsPage} />
        <Route path="/dashboard/warehouse/products/:id" component={ProductsPage} />
        <Route path="/dashboard/warehouse/clients" component={ClientsPage} />
        <Route path="/dashboard/warehouse/clients/:id" component={ClientsPage} />
        <Route path="/dashboard/warehouse/suppliers/list" component={SuppliersPage} />
        <Route path="/dashboard/warehouse/suppliers/list/:id" component={SuppliersPage} />
        <Route path="/dashboard/teams/contacts" component={ContactsPage} />
        <Route path="/dashboard/teams/contacts/:id" component={ContactsPage} />
        <Route path="/dashboard/warehouse/inventory/movements" component={NotFound} />
        <Route path="/dashboard/warehouse/locations" component={NotFound} />
        <Route path="/dashboard/warehouse/labels" component={NotFound} />
        <Route path="/dashboard/warehouse/alerts" component={NotFound} />
        <Route path="/dashboard/warehouse/audits" component={NotFound} />
        <Route path="/dashboard/warehouse/inventory/adjustments" component={NotFound} />
        <Route path="/dashboard/warehouse/sales-orders" component={NotFound} />
        <Route path="/dashboard/warehouse/clients" component={NotFound} />
        <Route path="/dashboard/warehouse/purchases" component={NotFound} />
        <Route path="/dashboard/warehouse/deliveries" component={NotFound} />
        <Route path="/dashboard/warehouse/suppliers/list" component={NotFound} />
        <Route path="/dashboard/warehouse/scanning/delivery" component={NotFound} />
        <Route path="/dashboard/warehouse/settings" component={NotFound} />
        <Route path="/dashboard/teams/contacts" component={NotFound} />
        <Route path="/dashboard/teams/communication/chat" component={NotFound} />
        <Route path="/dashboard/announcements" component={NotFound} />
        <Route path="/dashboard/teams/kanban" component={NotFound} />
        <Route path="/dashboard/teams/calendar" component={NotFound} />
        <Route path="/dashboard/organization/profile" component={NotFound} />
        <Route path="/dashboard/organization/branches" component={NotFound} />
        <Route path="/dashboard/organization/users/list" component={NotFound} />
        <Route path="/dashboard/organization/users/invitations" component={NotFound} />
        <Route path="/dashboard/organization/users/roles" component={NotFound} />
        <Route path="/dashboard/organization/billing" component={NotFound} />
        <Route path="/dashboard/support/help" component={NotFound} />
        <Route path="/dashboard/support/contact" component={NotFound} />
        <Route path="/dashboard/support/announcements/changelog" component={NotFound} />
        <Route path="/dashboard/support/announcements/status" component={NotFound} />
        <Route path="/dashboard/support/announcements/roadmap" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </AppShell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
