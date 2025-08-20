import { MoreHorizontal, SquareArrowOutUpRight } from "lucide-react";
import React, { useState } from "react";

const employees = [
  {
    name: "Anita",
    department: "IT Services",
    assigned: 90,
    ongoing: 90,
    overdue: 90,
    completed: "90%",
  },
  {
    name: "Rahul",
    department: "Human Resources",
    assigned: 31,
    ongoing: 31,
    overdue: 31,
    completed: "31%",
  },
  {
    name: "Priya",
    department: "Sales Division",
    assigned: 45,
    ongoing: 45,
    overdue: 45,
    completed: "45%",
  },
  {
    name: "Vikram",
    department: "Research and Development",
    assigned: 79,
    ongoing: 79,
    overdue: 79,
    completed: "79%",
  },
  {
    name: "Sita",
    department: "Marketing Team",
    assigned: 52,
    ongoing: 52,
    overdue: 52,
    completed: "52%",
  },
  {
    name: "Ravi",
    department: "Finance Department",
    assigned: 64,
    ongoing: 64,
    overdue: 64,
    completed: "64%",
  },
  {
    name: "Kiran",
    department: "Customer Support",
    assigned: 87,
    ongoing: 87,
    overdue: 87,
    completed: "87%",
  },
];

const EmployeeProgress = () => {
  const [activeTab, setActiveTab] = useState("Tasks");

  const tabs = [
    { name: "Tasks", count: 10 },
    { name: "Issues", count: 10 },
    { name: "Workflows", count: 10 },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow p-4 mb-4 h-[280px] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-4 shrink-0">
        <h3 className="text-md font-semibold text-gray-900">Employee wise progress</h3>
        <div className="flex items-center gap-2">
          <select className="border rounded-md text-sm px-2 py-1 mr-2">
            <option>Select Employee</option>
            {employees.map((emp) => (
              <option key={emp.name}>{emp.name}</option>
            ))}
          </select>

          <button className="text-gray-400 hover:text-gray-500">
            <SquareArrowOutUpRight className="w-4 h-4" />
          </button>
          <button className="text-gray-400 hover:text-gray-500">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-3">
        <div className="flex gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-1 pb-1 border-b-2 ${activeTab === tab.name
                ? "border-green-500 text-green-600 font-medium"
                : "border-transparent text-gray-500"
                }`}
            >
              {tab.name}
              <span
                className={`ml-1 px-1.5 text-xs rounded-full ${activeTab === tab.name
                  ? "bg-green-100 text-green-600"
                  : "bg-gray-100 text-gray-500"
                  }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-y-auto flex-1 custom-scrollbar">
        <table className="w-full border-collapse">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Name</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Department</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Assigned</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Ongoing</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Overdue</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Completed</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, idx) => (
              <tr key={idx} className="border-t">
                <td className="px-4 py-2 text-sm">{emp.name}</td>
                <td className="px-4 py-2 text-sm">{emp.department}</td>
                <td className="px-4 py-2 text-sm">{emp.assigned}</td>
                <td className="px-4 py-2 text-sm">{emp.ongoing}</td>
                <td className="px-4 py-2 text-sm">{emp.overdue}</td>
                <td className="px-4 py-2 text-sm">{emp.completed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeProgress;
