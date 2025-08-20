import { ReactNode } from "react";
import { Construction } from "lucide-react";
import DashboardLayout from "./DashboardLayout";

interface PlaceholderPageProps {
  title: string;
  description?: string;
  icon?: ReactNode;
}

export default function PlaceholderPage({
  title,
  description = "This page is under construction. Continue prompting to add content to this page.",
  icon = <Construction className="w-16 h-16 text-gray-400" />,
}: PlaceholderPageProps) {
  return (
    <DashboardLayout>
      <div className="flex items-center justify-center min-h-full bg-gray-50">
        <div className="text-center">
          <div className="flex justify-center mb-4">{icon}</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
          <p className="text-lg text-gray-600 max-w-md">{description}</p>
          <div className="mt-8">
            <p className="text-sm text-gray-500">
              Ask me to add content to this page to get started!
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
