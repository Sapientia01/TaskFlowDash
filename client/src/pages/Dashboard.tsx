import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type User, type Project, type Task } from "@shared/schema";
import { Plus, Search, Bell, FolderOpen, CheckSquare, Calendar, BarChart3, Brain, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatsCard } from "@/components/StatsCard";
import { ProjectCard } from "@/components/ProjectCard";
import { TaskCard } from "@/components/TaskCard";
import { ProgressChart } from "@/components/ProgressChart";
import { FocusMode } from "@/components/FocusMode";
import { ProjectModal } from "@/components/ProjectModal";
import { formatDuration } from "@/lib/utils";

export default function Dashboard() {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const { data: analytics } = useQuery<{
    activeProjects: number;
    completedProjects: number;
    overdueTasks: number;
    completedTasks: number;
    totalFocusTime: number;
  }>({
    queryKey: ["/api/analytics"],
  });

  // Get tasks for recent projects
  const recentProjects = projects.slice(0, 3);
  const projectsWithTasks = recentProjects.map(project => {
    const { data: tasks = [] } = useQuery<Task[]>({
      queryKey: ["/api/projects", project.id, "tasks"],
      enabled: !!project.id,
    });
    return { project, tasks };
  });

  // Sample data for charts
  const weeklyData = [3, 5, 4, 7, 6, 8, 2];
  const weeklyLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Mock today's tasks (in a real app, this would come from API)
  const todaysTasks = [
    {
      id: "1",
      title: "Review design mockups",
      description: "",
      priority: "medium" as const,
      status: "completed" as const,
      dueDate: new Date(),
      completedAt: new Date(),
      projectId: "1",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      title: "Fix API authentication bug",
      description: "",
      priority: "high" as const,
      status: "pending" as const,
      dueDate: new Date(),
      completedAt: null,
      projectId: "1",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "3",
      title: "Update project documentation",
      description: "",
      priority: "medium" as const,
      status: "pending" as const,
      dueDate: new Date(),
      completedAt: null,
      projectId: "1",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "4",
      title: "Team standup meeting",
      description: "",
      priority: "low" as const,
      status: "pending" as const,
      dueDate: new Date(),
      completedAt: null,
      projectId: "1",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="p-6 pb-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Good morning, {user?.name?.split(" ")[0] || "there"}!
            </h2>
            <p className="text-white/60">
              You have {todaysTasks.filter(t => t.status === "pending").length} tasks due today and{" "}
              {analytics?.overdueTasks || 0} overdue items.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              className="glass-morphism-dark text-white/70 hover:text-white backdrop-blur-xl floating-action relative"
            >
              <Bell className="w-5 h-5" />
              {(analytics?.overdueTasks || 0) > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse-soft" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="glass-morphism-dark text-white/70 hover:text-white backdrop-blur-xl floating-action"
            >
              <Search className="w-5 h-5" />
            </Button>
            <Button
              onClick={() => setIsProjectModalOpen(true)}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 floating-action"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Button>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="p-6 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Active Projects"
            value={analytics?.activeProjects || 0}
            change="+2 this week"
            changeType="positive"
            icon={FolderOpen}
            iconColor="bg-indigo-500/20 text-indigo-400"
            delay={0}
          />
          <StatsCard
            title="Completed Tasks"
            value={analytics?.completedTasks || 0}
            change="+15 this week"
            changeType="positive"
            icon={CheckSquare}
            iconColor="bg-emerald-500/20 text-emerald-400"
            delay={100}
          />
          <StatsCard
            title="Overdue Items"
            value={analytics?.overdueTasks || 0}
            change="-1 from yesterday"
            changeType="negative"
            icon={Calendar}
            iconColor="bg-red-500/20 text-red-400"
            delay={200}
          />
          <StatsCard
            title="Focus Time"
            value={formatDuration(analytics?.totalFocusTime || 0)}
            change="Today's total"
            changeType="neutral"
            icon={Brain}
            iconColor="bg-amber-500/20 text-amber-400"
            delay={300}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Projects */}
          <div className="lg:col-span-2 glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Recent Projects</h3>
              <div className="flex items-center space-x-2">
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="glass-morphism bg-transparent text-white text-sm border-white/10 focus:border-indigo-500 w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-morphism-dark border-white/20 text-white">
                    <SelectItem value="all">All Projects</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              {projectsWithTasks.map(({ project, tasks }) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  tasks={tasks}
                  onClick={() => {
                    // Navigate to project detail
                  }}
                />
              ))}
              
              {projects.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-white/60 mb-4">No projects yet. Create your first project!</p>
                  <Button
                    onClick={() => setIsProjectModalOpen(true)}
                    variant="outline"
                    className="glass-morphism border-white/20 text-white hover:bg-white/10"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Project
                  </Button>
                </div>
              )}
            </div>

            {projects.length > 0 && (
              <div className="mt-6 text-center">
                <Button
                  variant="ghost"
                  className="text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  View All Projects
                  <TrendingUp className="w-4 h-4 ml-1" />
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar Content */}
          <div className="space-y-6">
            {/* Today's Tasks */}
            <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
              <h3 className="text-lg font-bold text-white mb-4">Today's Tasks</h3>
              <div className="space-y-3">
                {todaysTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={(completed) => {
                      // Handle task toggle
                      console.log(`Task ${task.id} ${completed ? 'completed' : 'uncompleted'}`);
                    }}
                  />
                ))}
              </div>

              <Button
                variant="ghost"
                className="w-full mt-4 glass-morphism text-white/70 hover:text-white hover:bg-white/5 transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>

            {/* Weekly Analytics */}
            <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
              <h3 className="text-lg font-bold text-white mb-4">Weekly Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Tasks Completed</span>
                    <span className="text-white">24/30</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-green-600 h-2 rounded-full progress-bar"
                      style={{ width: "80%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Projects Progress</span>
                    <span className="text-white">67%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full progress-bar"
                      style={{ width: "67%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Focus Time</span>
                    <span className="text-white">28.5h/40h</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-amber-500 to-orange-600 h-2 rounded-full progress-bar"
                      style={{ width: "71%" }}
                    />
                  </div>
                </div>
              </div>

              {/* Mini Chart */}
              <div className="mt-6">
                <ProgressChart
                  data={weeklyData}
                  labels={weeklyLabels}
                  className="w-full h-24"
                />
              </div>
            </div>

            {/* Focus Mode Quick Access */}
            <FocusMode
              onStart={() => {
                console.log("Focus session started");
              }}
              onComplete={() => {
                console.log("Focus session completed");
              }}
            />
          </div>
        </div>

        {/* Quick Actions Floating Panel */}
        <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
          <Button
            size="icon"
            className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-full shadow-lg floating-action"
            title="Quick Add Task"
            onClick={() => setIsProjectModalOpen(true)}
          >
            <Plus className="w-6 h-6" />
          </Button>
          <Button
            size="icon"
            className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 rounded-full shadow-lg floating-action"
            title="Start Focus Mode"
            onClick={() => {
              // Navigate to focus mode
            }}
          >
            <Brain className="w-6 h-6" />
          </Button>
        </div>
      </div>

      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
      />
    </div>
  );
}
