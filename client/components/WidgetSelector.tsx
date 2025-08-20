import { X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";

interface WidgetSelectorProps {
  open: boolean;
  onClose: () => void;
  onCustomize: (selectedWidgets: string[]) => void;
}

const availableWidgets = [
  { id: "work-allocated", name: "Work Allocated", selected: true },
  { id: "employee-progress", name: "Employee wise progress", selected: false },
  { id: "review-tasks", name: "Review tasks", selected: false },
  { id: "department-allocation", name: "Department wise allocation", selected: false },
  { id: "overdue-tasks", name: "Overdue tasks", selected: false },
  { id: "workflows", name: "Workflows", selected: false },
  { id: "personal-notepad", name: "Personal Notepad", selected: false }
];

export default function WidgetSelector({ open, onClose, onCustomize }: WidgetSelectorProps) {
  const [widgets, setWidgets] = useState(availableWidgets);

  const handleWidgetToggle = (widgetId: string) => {
    setWidgets(prev => 
      prev.map(widget => 
        widget.id === widgetId 
          ? { ...widget, selected: !widget.selected }
          : widget
      )
    );
  };

  const handleCustomize = () => {
    const selectedWidgets = widgets.filter(w => w.selected).map(w => w.id);
    onCustomize(selectedWidgets);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Select Widgets</DialogTitle>
        </DialogHeader>

        <div>
          {/* Widget Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {widgets.map((widget) => (
              <div 
                key={widget.id}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  widget.selected ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleWidgetToggle(widget.id)}
              >
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={widget.selected}
                    onCheckedChange={() => handleWidgetToggle(widget.id)}
                    className={widget.selected ? 'bg-primary border-primary' : ''}
                  />
                  <span className="text-sm font-medium text-gray-900">{widget.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleCustomize}
              className="flex-1 bg-primary hover:bg-primary/90 text-white"
            >
              Customise
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
