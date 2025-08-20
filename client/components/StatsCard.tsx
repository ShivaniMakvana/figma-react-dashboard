import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: ReactNode;
  iconBgColor: string;
  textColor?: string;
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  iconBgColor,
  textColor = "text-gray-900",
}: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div
            className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center",
              iconBgColor,
            )}
          >
            {icon}
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-600">{title}</h3>
            <p className={cn("text-2xl font-semibold", textColor)}>{value}</p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-4">{subtitle}</p>
    </div>
  );
}
