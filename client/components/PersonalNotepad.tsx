import { useState } from "react";
import { MoreHorizontal, SquareArrowOutUpRight } from "lucide-react";

const notes = [
  {
    id: 1,
    title: "Make shift & assign",
    description:
      "Assign individuals to specific shifts based on availability and role requirements",
  },
  {
    id: 2,
    title: "Menu correction",
    description:
      "Update the menu to show the dishes and their ingredients clearly. Point out any new cooking methods or dietary options.",
  },
];

export default function PersonalNotepad() {
  const [expandedIds, setExpandedIds] = useState<number[]>([1]); // first expanded
  const [selectedIds, setSelectedIds] = useState<number[]>([1]); // first selected

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white rounded-lg border  h-[280px] border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Personal Notepad
        </h3>
        <div>
          <button className="text-gray-400 hover:text-gray-500">
            <SquareArrowOutUpRight className="w-4 h-4 mr-2" />
          </button>
          <button className="text-gray-400 hover:text-gray-500">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Notes List */}
      <div className="space-y-4">
        {notes.map((note) => {
          const isExpanded = expandedIds.includes(note.id);
          const isSelected = selectedIds.includes(note.id);

          return (
            <div
              key={note.id}
              onClick={() => {
                toggleExpand(note.id);
                toggleSelect(note.id);
              }}
              className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${isSelected
                  ? "border-dashboard-green"
                  : "border-gray-200 hover:border-gray-300"
                }`}
            >
              {/* Title + round check */}
              <div className="flex items-center space-x-2">
                {isSelected ? (
                  <span className="w-5 h-5 flex items-center justify-center rounded-full border-2 border-dashboard-green bg-dashboard-green text-white">
                    ✓
                  </span>
                ) : (
                  <span className="w-5 h-5 rounded-full border-2 border-gray-300" />
                )}
                <h4
                  className={`font-medium ${isSelected ? "text-dashboard-green" : "text-gray-900"
                    }`}
                >
                  {note.title}
                </h4>
              </div>

              {/* Expand description */}
              {isExpanded && (
                <p className="text-sm text-gray-600 mt-2 ml-7">
                  {note.description}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
