import { Users } from "lucide-react";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Teams() {
  return (
    <PlaceholderPage
      title="Teams"
      description="Manage your teams and team members here. Continue prompting to add team management features."
      icon={<Users className="w-16 h-16 text-dashboard-green" />}
    />
  );
}
