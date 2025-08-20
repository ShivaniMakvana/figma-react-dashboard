import { MoreHorizontal, ChevronDown, SquareArrowOutUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const tasks = [
  {
    id: 1,
    name: "Menu Planning",
    assignedTo: "Ajay",
    status: "Ongoing",
    dueDate: "12-07-2024",
    priority: "P1",
  },
  {
    id: 2,
    name: "Staff Scheduling",
    assignedTo: "Priya",
    status: "Ongoing",
    dueDate: "01-05-2024",
    priority: "P1",
  },
  {
    id: 3,
    name: "Inventory management",
    assignedTo: "Vijay",
    status: "Ongoing",
    dueDate: "05-08-2024",
    priority: "P2",
  },
  {
    id: 4,
    name: "Customer Feedback Analysis",
    assignedTo: "Ahmed",
    status: "Ongoing",
    dueDate: "11-06-2024",
    priority: "P1",
  },
];

export default function OvertimeTasks() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 h-[280px] flex flex-col">
      {/* Sticky Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
        <h3 className="text-lg font-semibold text-gray-900">Overtime tasks</h3>
        <div className="flex items-center space-x-3">
          <div>
            <button className="text-gray-400 hover:text-gray-500">
              <SquareArrowOutUpRight className="w-4 h-4 mr-2" />
            </button>
            <button className="text-gray-400 hover:text-gray-500">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="overflow-y-auto flex-1 custom-scrollbar">
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0 bg-gray=50 z-10">
            <tr className="border-b border-gray-200">
              <th className="text-left text-sm py-3 px-4 font-medium text-gray-600">
                Task name
              </th>
              <th className="text-left text-sm py-3 px-4 font-medium text-gray-600">
                Assigned to
              </th>
              <th className="text-left text-sm py-3 px-4 font-medium text-gray-600">
                Status
              </th>
              <th className="text-left text-sm py-3 px-4 font-medium text-gray-600">
                Due date
              </th>
              <th className="text-center text-sm py-3 px-4 font-medium text-gray-600">
                Priority
              </th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr
                key={task.id}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="py-3 px-4 font-medium text-gray-900">
                  {task.name}
                </td>
                <td className="py-3 px-4 text-gray-600">{task.assignedTo}</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    {task.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600">{task.dueDate}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                      task.priority === "P1"
                        ? "bg-red-100 text-red-800"
                        : "bg-orange-100 text-orange-800"
                    }`}
                  >
                    {task.priority}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
