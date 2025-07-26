import { Task } from "@shared/schema";
import { formatDate, isOverdue, getPriorityColor } from "@/lib/utils";
import { Calendar, Clock } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  onToggle?: (completed: boolean) => void;
}

export function TaskCard({ task, onToggle }: TaskCardProps) {
  const overdue = task.dueDate ? isOverdue(task.dueDate) : false;
  const completed = task.status === "completed";
  const priorityColor = getPriorityColor(task.priority);

  return (
    <div
      className={cn(
        "flex items-center space-x-3 p-3 glass-morphism rounded-xl",
        overdue && !completed && "overdue-task",
        task.priority === "high" && "task-priority-high",
        task.priority === "medium" && "task-priority-medium",
        task.priority === "low" && "task-priority-low"
      )}
    >
      <Checkbox
        checked={completed}
        onCheckedChange={onToggle}
        className="data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
      />
      
      <div className="flex-1 min-w-0">
        <span
          className={cn(
            "text-white block truncate",
            completed && "line-through text-white/60"
          )}
        >
          {task.title}
        </span>
        
        {task.dueDate && (
          <div className="flex items-center space-x-1 mt-1 text-xs text-white/60">
            <Calendar className="w-3 h-3" />
            <span className={overdue && !completed ? "text-red-400" : ""}>
              {formatDate(task.dueDate)}
            </span>
          </div>
        )}
      </div>
      
      <div className="flex items-center space-x-2">
        <span className={cn("text-xs font-medium", priorityColor)}>
          {task.priority}
        </span>
        {completed && (
          <span className="text-xs text-emerald-400">Completed</span>
        )}
        {overdue && !completed && (
          <Clock className="w-4 h-4 text-red-400" />
        )}
      </div>
    </div>
  );
}
