import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { FileQuestion } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <DashboardLayout>
      <div className="flex items-center justify-center h-full">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="p-8">
            <FileQuestion className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">{title}</h1>
            <p className="text-gray-600 mb-4">
              {description || "This page is not yet implemented."}
            </p>
            <p className="text-sm text-gray-500">
              Continue prompting to add content to this page.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
