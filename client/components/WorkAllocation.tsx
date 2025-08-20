"use client";

import { useState } from "react";
import { ChevronDown, Calendar, Clock, MessageSquare, Briefcase, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const tasks = [
  {
    id: "#3789",
    title: "How to Manage Stock",
    date: "22 June, 2024",
    time: "11:00 am",
    status: "Ongoing",
    priority: "Inventory",
    comments: 14,
  },
  {
    id: "#6047",
    title: "Tool for Managing Reservations",
    date: "5 October, 2025",
    time: "11:30 am",
    status: "Ongoing",
    priority: "Inventory",
    comments: 17,
  },
  {
    id: "#7182",
    title: "Tracking Daily Earnings",
    date: "12 October, 2024",
    time: "11:00 am",
    status: "Ongoing",
    priority: "Inventory",
    comments: 18,
  },
  {
    id: "#6047",
    title: "Tool for Managing Reservations",
    date: "5 September, 2025",
    time: "11:00 am",
    status: "Ongoing",
    priority: "Inventory",
    comments: 17
  },
  {
    id: "#4820",
    title: "Coordinating Employee Shifts",
    date: "10 July, 2025",
    time: "11:00 am",
    status: "Ongoing",
    priority: "Inventory",
    comments: 15
  },
  {
    id: "#5913",
    title: "Reviewing Client Happiness",
    date: "1 August, 2024",
    time: "11:00 am",
    status: "Ongoing",
    priority: "Inventory",
    comments: 16
  },
  {
    id: "#2456",
    title: "Ways to Prepare Meals",
    date: "15 May, 2024",
    time: "11:00 am",
    status: "Ongoing",
    priority: "Inventory",
    comments: 13
  },
  {
    id: "#3333",
    title: "New Feature Testing",
    date: "20 August, 2025",
    time: "3:00 pm",
    status: "Ongoing",
    priority: "Inventory",
    comments: 22
  },
  {
    id: "#4444",
    title: "Client Onboarding",
    date: "12 June, 2025",
    time: "2:00 pm",
    status: "Ongoing",
    priority: "Inventory",
    comments: 10
  },
  {
    id: "$5555",
    title: "Bug Fix Review",
    date: "30 July, 2025",
    time: "4:30 pm",
    status: "Ongoing",
    priority: "Inventory",
    comments: 8
  },
];

function TaskCard({ task }: { task: any }) {
  return (
    <div className="bg-white rounded-[12px] border border-gray-200 h-[117px] p-4 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
      {/* Top row: ID + comments */}
      <div className="flex justify-between items-center text-xs text-gray-500">
        <span className="font-medium text-gray-700 truncate">ID {task.id}</span>
        <div className="flex items-center gap-1 text-gray-400 shrink-0">
          <MessageSquare className="w-4 h-4" />
          <span>{task.comments}</span>
        </div>
      </div>

      {/* Title (clamped to 2 lines max) */}
      <h4 className="font-medium text-gray-900 text-sm leading-snug line-clamp-2">
        {task.title}
      </h4>

      {/* Date + Time */}
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1 min-w-0">
          <Calendar className="w-3 h-3 shrink-0" />
          <span className="truncate">{task.date}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {task.time}
        </div>
      </div>

      {/* Bottom row: status + priority */}
      <div className="flex items-center justify-between text-xs">
        <span className="px-2 py-0.5 font-medium bg-yellow-50 text-yellow-600 rounded-full">
          {task.status}
        </span>
        <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
          <Briefcase className="w-3 h-3" />
          {task.priority}
        </span>
      </div>
    </div>
  );
}

export default function WorkAllocation() {
  const [activeTab, setActiveTab] = useState("Tasks");

  const tabs = [
    { name: "Tasks", count: tasks.length },
    { name: "Issues", count: 10 },
    { name: "Forms", count: 10 },
  ];

  return (
    <div className="bg-white rounded-[12px] border border-gray-200 p-3 mb-4 h-[280px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <h3 className="text-lg font-semibold text-gray-900">Work Allocated</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Select Employee</span>
          <Button variant="outline" size="sm">
            Employee Name
            <ChevronDown className="w-4 h-4 ml-2" />
          </Button>
          <button className="text-gray-400 hover:text-gray-500">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200 mb-4 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-2 pb-2 text-sm font-medium border-b-2 ${activeTab === tab.name
                ? "text-dashboard-green border-dashboard-green"
                : "text-gray-500 border-transparent"
              }`}
          >
            {tab.name}
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${activeTab === tab.name
                  ? "bg-dashboard-green text-white"
                  : "bg-gray-100 text-gray-600"
                }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Task list (fixed card height + scroll) */}
      <div className="overflow-y-auto flex-1 pr-2 custom-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tasks.map((task, idx) => (
            <TaskCard key={idx} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
}

