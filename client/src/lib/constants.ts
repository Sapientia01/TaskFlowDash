export const PRIORITY_COLORS = {
  low: "hsl(142, 76%, 36%)",
  medium: "hsl(38, 92%, 50%)",
  high: "hsl(0, 84.2%, 60.2%)",
} as const;

export const STATUS_COLORS = {
  active: "hsl(207, 90%, 54%)",
  completed: "hsl(142, 76%, 36%)",
  archived: "hsl(240, 5%, 64.9%)",
  overdue: "hsl(0, 84.2%, 60.2%)",
} as const;

export const CATEGORY_COLORS = [
  "#6366f1", // indigo
  "#f59e0b", // amber
  "#10b981", // emerald
  "#8b5cf6", // violet
  "#f97316", // orange
  "#06b6d4", // cyan
  "#84cc16", // lime
  "#ec4899", // pink
] as const;

export const FOCUS_DURATIONS = {
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15,
  custom: 30,
} as const;
