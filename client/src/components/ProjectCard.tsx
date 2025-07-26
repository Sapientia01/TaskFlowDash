import { Project, Task } from "@shared/schema";
import { formatDate, isOverdue, calculateProgress, getPriorityColor } from "@/lib/utils";
import { Calendar, User, CheckSquare, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  tasks: Task[];
  onClick?: () => void;
}

export function ProjectCard({ project, tasks, onClick }: ProjectCardProps) {
  const completedTasks = tasks.filter(task => task.status === "completed").length;
  const totalTasks = tasks.length;
  const progress = calculateProgress(completedTasks, totalTasks);
  
  const overdue = project.dueDate ? isOverdue(project.dueDate) : false;
  const hasOverdueTasks = tasks.some(task => 
    task.dueDate && isOverdue(task.dueDate) && task.status === "pending"
  );

  const priorityColor = getPriorityColor(project.priority);

  return (
    <div
      className={cn(
        "glass-morphism p-4 rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer group",
        overdue && "overdue-task",
        project.priority === "high" && "task-priority-high",
        project.priority === "medium" && "task-priority-medium",
        project.priority === "low" && "task-priority-low"
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h4 className="font-semibold text-white group-hover:text-indigo-400 transition-colors">
              {project.title}
            </h4>
            <Badge
              variant="secondary"
              className="bg-indigo-500/20 text-indigo-400 border-0"
            >
              {project.category}
            </Badge>
            {overdue && (
              <Badge variant="destructive" className="bg-red-500/20 text-red-400 border-0">
                OVERDUE
              </Badge>
            )}
            {hasOverdueTasks && !overdue && (
              <Badge variant="destructive" className="bg-orange-500/20 text-orange-400 border-0">
                TASKS OVERDUE
              </Badge>
            )}
          </div>
          
          {project.description && (
            <p className="text-white/60 text-sm mb-3">{project.description}</p>
          )}
          
          <div className="flex items-center space-x-4 text-sm text-white/60">
            {project.dueDate && (
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span className={overdue ? "text-red-400" : ""}>
                  {formatDate(project.dueDate)}
                </span>
              </div>
            )}
            <div className="flex items-center space-x-1">
              <CheckSquare className="w-4 h-4" />
              <span>{completedTasks}/{totalTasks} tasks</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span className={priorityColor}>
                {project.priority}
              </span>
            </div>
          </div>
        </div>
        
        <div className="ml-4 text-right">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
            {progress}%
          </div>
        </div>
      </div>
      
      <div className="mt-3">
        <Progress value={progress} className="h-2" />
      </div>
    </div>
  );
}
