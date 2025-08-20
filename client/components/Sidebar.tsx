import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import Logo from "@/img/logo.png";
import {
  Home,
  Users,
  Settings,
  LogOut,
  Search,
  BookOpen,
  BarChart3,
  ListChecks,
  BadgeAlert,
  ClipboardType,
  CalendarDays,
  LayoutTemplate,
  MessageCircleMore,
} from "lucide-react";

const navigation = [
  { icon: Home, label: "Home", href: "/" },
  { icon: ListChecks, label: "Tasks", href: "/tasks" },
  { icon: ListChecks, label: "Tasks", href: "/tasks-2" },
  { icon: BadgeAlert, label: "Issues", href: "/issues" },
  { icon: ClipboardType, label: "Forms", href: "/forms" },
  { icon: CalendarDays, label: "Calendar", href: "/calendar" },
  { icon: LayoutTemplate, label: "Browse Templates", href: "/templates" },
  { icon: BookOpen, label: "Template Library", href: "/library" },
  { icon: Users, label: "User Management", href: "/users" },
  { icon: BarChart3, label: "Reports", href: "/reports" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: LogOut, label: "Log Out", href: "/logout" },
];

const bottomNavigation = [{ name: "Log Out", href: "/logout", icon: LogOut }];

export default function Sidebar() {
  const location = useLocation();

  return (
    <>
      <div className="flex flex-col">
        {/* Logo */}
        <div className="flex h-[56px] items-center px-3 bg-white border-b border-gray-200">
          <div className="flex items-center p-3">
            <img src={Logo} alt="Petpooja Tasks" className="h-auto w-auto" />
          </div>
        </div>
        <div className="flex h-screen w-[200px] flex-col bg-white border-r border-gray-200">


          {/* Navigation */}
          <nav className="flex-1 px-3 py-3">
            <ul role="list" className="space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      className={cn(
                        "group flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-green-50 text-green-600"
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
                      )}
                    >
                      <item.icon
                        className={cn(
                          "mr-3 h-5 w-5 flex-shrink-0",
                          isActive
                            ? "text-green-600"
                            : "text-gray-400 group-hover:text-gray-500",
                        )}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User Profile */}
          <div className="px-3 py-3">
            <div className="space-y-2">
              {/* Chat option */}
              <Link
                to="/chat"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-gray-600 hover:bg-gray-100 hover:text-gray-900 shadow-md"
              >
                <MessageCircleMore className="w-5 h-5" />
                Chat
              </Link>


              {/* User Info */}
              <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-gray-50 shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">A</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Ajay</p>
                  <p className="text-xs text-gray-500">Manager</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

    </>
  );
}
