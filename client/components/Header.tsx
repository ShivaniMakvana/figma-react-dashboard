import { Bell, ChevronDown, Home, Building2, Plus, CalendarDays, Bot } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "./ui/button";

interface HeaderProps {
  onOutletClick: () => void;
  onAddWidget: () => void;
}

export default function Header({ onOutletClick, onAddWidget }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 h-[56px] flex items-center justify-between shadow-sm">
      {/* Left Side */}
      <div className="flex items-center gap-2">
        <Home className="w-5 h-5 text-gray-700" />
        <span className="text-sm font-medium text-gray-600">Home</span>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Bot Icon */}
        <Bot className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" />

        {/* Notification Bell */}
        <div className="relative cursor-pointer">
          <Bell className="w-5 h-5 text-gray-600 hover:text-gray-800" />
          <Badge className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center p-0 border-2 border-white">
            3
          </Badge>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-700 bg-gray-100 border border-gray-200 rounded-lg px-3 py-1.5">
          <span>24-03-2001</span>
          <CalendarDays className="w-4 h-4 ml-2" />
        </div>

        {/* Outlet Selector */}
        <button
          onClick={onOutletClick}
          className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-200 transition-colors"
        >
          <Building2 className="w-4 h-4  text-gray-500 cursor-pointer" />
          <span>Outlet name</span>
          <ChevronDown className="w-4 h-4" />
        </button>

        {/* Create Button */}
        <Button
          onClick={onAddWidget}
          className="bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-lg px-4 h-9 flex items-center shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Create
        </Button>
      </div>
    </header>
  );
}
