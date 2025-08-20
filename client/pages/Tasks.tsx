import { CheckSquare } from "lucide-react";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Tasks() {
  return (
    <PlaceholderPage
      title="Tasks"
      description="Manage and track all your tasks here. Continue prompting to add task management features."
      icon={<CheckSquare className="w-16 h-16 text-dashboard-green" />}
    />
  );
}
