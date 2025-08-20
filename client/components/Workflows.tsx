import { MoreHorizontal, SquareArrowOutUpRight, Eye } from "lucide-react";

const workflows = [
  {
    id: 1,
    name: "Stock Control Strategies",
    responses: 47,
    tasks: 22,
  },
  {
    id: 2,
    name: "How to Handle Inventory",
    responses: 23,
    tasks: 15,
  },
  {
    id: 3,
    name: "Inventory Management Tips",
    responses: 56,
    tasks: 30,
  },
  {
    id: 4,
    name: "Managing Your Stock Effectively",
    responses: 89,
    tasks: 5,
  },
  {
    id: 5,
    name: "Optimizing Your Inventory",
    responses: 78,
    tasks: 12,
  },
  {
    id: 6,
    name: "Stock Management Techniques",
    responses: 34,
    tasks: 8,
  },
];

export default function Workflows() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 h-[280px] p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Workflows</h3>
        <div className="flex items-center space-x-3">
          <button className="text-gray-400 hover:text-gray-500">
            <SquareArrowOutUpRight className="w-4 h-4" />
          </button>
          <button className="text-gray-400 hover:text-gray-500">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Workflows Grid */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-2 gap-4 pb-2">
          {workflows.map((workflow) => (
            <div
              key={workflow.id}
              className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
            >
              {/* Header with title and eye icon */}
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-900 leading-tight pr-2">
                  {workflow.name}
                </h4>
                <Eye className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </div>

              {/* Metrics */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-4">
                  <div className="text-xs">
                    <span className="text-gray-500">Responses</span>{" "}
                    <span className="font-medium text-gray-900">{workflow.responses}</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-500">| Tasks</span>{" "}
                    <span className="font-medium text-gray-900">{workflow.tasks}</span>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex justify-end">
                <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-white">A</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
