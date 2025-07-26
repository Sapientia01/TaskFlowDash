import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, isToday, isPast, isThisWeek } from "date-fns"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string | null) {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  return format(d, "MMM d, yyyy");
}

export function formatRelativeDate(date: Date | string | null) {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  
  if (isToday(d)) {
    return "Today";
  }
  
  if (isThisWeek(d)) {
    return format(d, "EEEE");
  }
  
  return format(d, "MMM d");
}

export function isOverdue(date: Date | string | null) {
  if (!date) return false;
  const d = typeof date === "string" ? new Date(date) : date;
  return isPast(d) && !isToday(d);
}

export function calculateProgress(completed: number, total: number) {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins}m`;
  }
  
  return `${hours}h ${mins}m`;
}

export function getPriorityColor(priority: string) {
  switch (priority) {
    case "high":
      return "text-red-400";
    case "medium":
      return "text-amber-400";
    case "low":
      return "text-emerald-400";
    default:
      return "text-gray-400";
  }
}

export function getStatusColor(status: string) {
  switch (status) {
    case "completed":
      return "text-emerald-400";
    case "active":
      return "text-blue-400";
    case "archived":
      return "text-gray-400";
    default:
      return "text-gray-400";
  }
}
