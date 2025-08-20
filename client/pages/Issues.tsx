import { AlertCircle } from "lucide-react";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Issues() {
  return (
    <PlaceholderPage
      title="Issues"
      description="Track and resolve issues here. Continue prompting to add issue management features."
      icon={<AlertCircle className="w-16 h-16 text-orange-500" />}
    />
  );
}
