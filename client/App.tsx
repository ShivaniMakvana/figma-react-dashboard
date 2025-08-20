import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PlaceholderPage from "./pages/PlaceholderPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/tasks" element={<PlaceholderPage title="Tasks" description="Manage your tasks and assignments" />} />
          <Route path="/tasks-2" element={<PlaceholderPage title="Tasks" description="Additional task management features" />} />
          <Route path="/issues" element={<PlaceholderPage title="Issues" description="Track and resolve issues" />} />
          <Route path="/forms" element={<PlaceholderPage title="Forms" description="Manage workflow tasks" />} />
          <Route path="/calendar" element={<PlaceholderPage title="Calendar" description="Schedule and organize events" />} />
          <Route path="/templates" element={<PlaceholderPage title="Browse Templates" description="Explore available templates" />} />
          <Route path="/library" element={<PlaceholderPage title="Template Library" description="Manage your template collection" />} />
          <Route path="/users" element={<PlaceholderPage title="User Management" description="Manage system users" />} />
          <Route path="/reports" element={<PlaceholderPage title="Reports" description="View analytics and reports" />} />
          <Route path="/settings" element={<PlaceholderPage title="Settings" description="Configure application settings" />} />
          <Route path="/chat" element={<PlaceholderPage title="Chat" description="Team communication and messaging" />} />
          <Route path="/logout" element={<PlaceholderPage title="Logout" description="You have been logged out" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
