import { MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const departmentData = [
  { department: "Sales", tasks: 15, overdueTasks: 5, issues: 8, overdueIssues: 3, forms: 12, overdueResponses: 2 },
  { department: "Marketing", tasks: 30, overdueTasks: 8, issues: 15, overdueIssues: 5, forms: 25, overdueResponses: 4 },
  { department: "HR", tasks: 45, overdueTasks: 15, issues: 35, overdueIssues: 10, forms: 40, overdueResponses: 8 },
  { department: "IT", tasks: 65, overdueTasks: 10, issues: 55, overdueIssues: 8, forms: 60, overdueResponses: 6 },
  { department: "Finance", tasks: 80, overdueTasks: 15, issues: 70, overdueIssues: 12, forms: 75, overdueResponses: 10 },
  { department: "Operations", tasks: 85, overdueTasks: 12, issues: 75, overdueIssues: 10, forms: 80, overdueResponses: 8 },
  { department: "Management", tasks: 90, overdueTasks: 10, issues: 85, overdueIssues: 10, forms: 88, overdueResponses: 12 },
];

const tabs = [
  { id: "tasks", label: "Tasks", primaryKey: "tasks", secondaryKey: "overdueTasks", primaryLabel: "Tasks", secondaryLabel: "Overdue Tasks" },
  { id: "issues", label: "Issues", primaryKey: "issues", secondaryKey: "overdueIssues", primaryLabel: "Issues", secondaryLabel: "Overdue Tasks" },
  { id: "forms", label: "Forms", primaryKey: "forms", secondaryKey: "overdueResponses", primaryLabel: "Forms", secondaryLabel: "Overdue Responses" },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
  activeTab: string;
}

const CustomTooltip = ({ active, payload, label, activeTab }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const currentTab = tabs.find(tab => tab.id === activeTab);
    const primaryValue = payload[0]?.value || 0;
    const secondaryValue = payload[1]?.value || 0;
    const total = primaryValue + secondaryValue;

    const primaryPercentage = Math.round((primaryValue / total) * 100);
    const secondaryPercentage = Math.round((secondaryValue / total) * 100);

    return (
      <div className="bg-gray-800 text-white p-3 rounded-lg shadow-lg border border-gray-600 text-xs">
        <div className="font-medium mb-2">{label}</div>
        <div className="space-y-1">
          <div>• {currentTab?.primaryLabel}: {primaryPercentage}% ({primaryValue})</div>
          <div>• {currentTab?.secondaryLabel}: {secondaryPercentage}% ({secondaryValue})</div>
        </div>
      </div>
    );
  }
  return null;
};

export default function DepartmentChart() {
  const [activeTab, setActiveTab] = useState("tasks");

  const currentTab = tabs.find(tab => tab.id === activeTab)!;

  const chartData = departmentData.map(dept => ({
    name: dept.department,
    primary: dept[currentTab.primaryKey as keyof typeof dept] as number,
    secondary: dept[currentTab.secondaryKey as keyof typeof dept] as number,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 w-full max-w-2xl h-[280px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-900">Department wise allocation</h2>
        <button className="text-gray-400 hover:text-gray-500">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-3 text-xs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-1 border-b-2 transition-colors ${activeTab === tab.id
                ? "text-blue-600 border-blue-600 font-medium"
                : "text-gray-500 border-transparent hover:text-gray-700"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-3 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-teal-400"></div>
          <span className="text-gray-600">{currentTab.primaryLabel}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-300"></div>
          <span className="text-gray-600">{currentTab.secondaryLabel}</span>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-[180px] flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 40 }}
            barCategoryGap="20%"
          >
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
              interval={0}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
              tickFormatter={(value) => `${value}%`}
              domain={[0, 100]}
              ticks={[0, 20, 40, 60, 80, 100]}
            />
            <Tooltip
              content={(props) => <CustomTooltip {...props} activeTab={activeTab} />}
              cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }}
            />
            <Bar dataKey="primary" stackId="dept" fill="#4FD1C7" radius={[0, 0, 4, 4]} />
            <Bar dataKey="secondary" stackId="dept" fill="#FCD34D" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
