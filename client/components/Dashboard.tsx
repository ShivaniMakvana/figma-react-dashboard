import { Brain, FileText, ListChecks, BadgeAlert } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import WorkAllocation from "./WorkAllocation";
import EmployeeProgress from "./EmployeeProgress";
import PersonalNotepad from "./PersonalNotepad";
import DepartmentChart from "./DepartmentChart";
import OvertimeTasks from "./OvertimeTasks";
import Workflows from "./Workflows";

interface SubtitleItem {
  label: string;
  value: number;
  color: string;
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  count: number;
  subtitle: SubtitleItem[];
  iconBgColor: string;
}
function StatCard({ icon, title, count, subtitle, iconBgColor }: StatCardProps) {
  return (
    <Card className="min-w-[280px] flex-shrink-0 h-[95px] bg-white border border-gray-200 rounded-[12px] shadow-sm">
      <CardContent className="p-4 h-full flex items-center">
        <div className="flex items-center gap-4 w-full">
          {/* Icon */}
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconBgColor}`}>
            {icon}
          </div>

          {/* Content */}
          <div className="flex-1">
            {/* Title + Count */}
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">{count}</span>
              <span className="text-base font-semibold text-gray-800">{title}</span>
            </div>

            {/* Subtitle badges */}
            <div className="mt-1 text-sm text-gray-600 flex flex-wrap gap-x-3">
              {subtitle.map((item, idx) => (
                <span key={idx} className="flex items-center gap-1">
                  {item.label}:
                  <span
                    className={`px-2 py-0.5 text-xs font-medium rounded-full ${item.color}`}
                  >
                    {item.value}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


export default function Dashboard() {
  const stats = [
    {
      icon: <Brain className="w-6 h-6 text-white" />,
      title: "AI Review",
      count: 22,
      subtitle: [
        { label: "Manually Approve", value: 2, color: "bg-red-100 text-red-600" },
        { label: "Completed", value: 10, color: "bg-green-100 text-green-600" },
        { label: "Rejected by AI", value: 10, color: "bg-yellow-100 text-yellow-600" },
      ],
      iconBgColor: "bg-primary",
    },
    {
      icon: <ListChecks className="w-6 h-6 text-white" />,
      title: "Tasks",
      count: 22,
      subtitle: [
        { label: "Ongoing", value: 10, color: "bg-yellow-100 text-yellow-600" },
        { label: "Overdue", value: 2, color: "bg-red-100 text-red-600" },
        { label: "Completed", value: 10, color: "bg-green-100 text-green-600" },
        { label: "Scheduled", value: 0, color: "bg-purple-100 text-purple-600" },
      ],
      iconBgColor: "bg-blue-400",
    },
    {
      icon: <BadgeAlert className="w-6 h-6 text-white" />,
      title: "Issues",
      count: 22,
      subtitle: [
        { label: "Ignored", value: 2, color: "bg-red-100 text-red-600" },
        { label: "Resolved", value: 10, color: "bg-green-100 text-green-600" },
        { label: "Open", value: 10, color: "bg-yellow-100 text-yellow-600" },
      ],
      iconBgColor: "bg-orange-400",
    },
    {
      icon: <FileText className="w-6 h-6 text-white" />,
      title: "Forms",
      count: 22,
      subtitle: [
        { label: "Open Responses", value: 0, color: "bg-purple-100 text-purple-500" },
        { label: "Submitted Responses", value: 10, color: "bg-green-100 text-green-500" },
        { label: "Ongoing Task", value: 10, color: "bg-yellow-100 text-yellow-500" },
      ],
      iconBgColor: "bg-purple-400",
    },
  ];


  return (
    <div className="mb-6">
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Work Allocation */}
      <WorkAllocation />

      <EmployeeProgress />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}

        <div className="space-y-6">
          <PersonalNotepad />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <DepartmentChart />
        </div>

        <div className="space-y-6">
          <OvertimeTasks />
        </div>

        <Workflows />
      </div>
    </div>
  );
}
