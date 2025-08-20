import { useState, createContext, useContext } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import OutletModal from "./OutletModal";
import WidgetSelector from "./WidgetSelector";
import { Button } from "@/components/ui/button";
import { LayoutTemplate } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

interface DashboardContextType {
  openWidgetSelector: () => void;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardLayout');
  }
  return context;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();
  const [isOutletModalOpen, setIsOutletModalOpen] = useState(false);
  const [isWidgetSelectorOpen, setIsWidgetSelectorOpen] = useState(false);

  const isHomePage = location.pathname === '/';

  const handleOutletClick = () => {
    setIsOutletModalOpen(true);
  };

  const openWidgetSelector = () => {
    setIsWidgetSelectorOpen(true);
  };

  const contextValue: DashboardContextType = {
    openWidgetSelector
  };

  return (
    <DashboardContext.Provider value={contextValue}>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header onOutletClick={handleOutletClick} onAddWidget={openWidgetSelector} />
          <main className="flex-1 overflow-y-auto p-3 md:p-6">
            {/* Greeting section with Add Widget button */}
            <div className={`mb-6 ${isHomePage ? 'flex items-center justify-between' : ''}`}>
              <h1 className="text-2xl font-semibold text-gray-900">Good Evening ! Ajay</h1>
              {isHomePage && (
                <Button
                  onClick={openWidgetSelector}
                  className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium"
                >
                  <LayoutTemplate className="w-4 h-4" />
                  Add Widget
                </Button>
              )}
            </div>
            {children}
          </main>
        </div>
        <OutletModal
          open={isOutletModalOpen}
          onClose={() => setIsOutletModalOpen(false)}
        />
        <WidgetSelector
          open={isWidgetSelectorOpen}
          onClose={() => setIsWidgetSelectorOpen(false)}
          onCustomize={() => {}} // This would be handled by the specific dashboard
        />
      </div>
    </DashboardContext.Provider>
  );
}
