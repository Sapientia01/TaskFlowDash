import { Link, useLocation } from "wouter";
import { useTheme } from "@/hooks/use-theme";
import { useQuery } from "@tanstack/react-query";
import { type User, type Project } from "@shared/schema";
import {
  Home,
  FolderOpen,
  CheckSquare,
  Calendar,
  BarChart3,
  Brain,
  Sun,
  Moon,
  Settings,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile: boolean;
}

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: FolderOpen },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Focus Mode", href: "/focus", icon: Brain },
];

export function Sidebar({ isOpen, onClose, isMobile }: SidebarProps) {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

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

  const activeProjects = projects.filter((p) => p.status === "active").length;
  const completedTasks = analytics?.completedTasks || 0;

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          "w-64 md:w-72 glass-morphism-dark border-r border-white/10 backdrop-blur-xl transition-all duration-300 z-50",
          isMobile ? "fixed h-full" : "relative",
          isMobile && !isOpen ? "-translate-x-full" : "translate-x-0"
        )}
      >
        <div className="flex flex-col h-full p-6">
          {/* Logo & Theme Toggle */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <CheckSquare className="text-white text-lg" />
              </div>
              <h1 className="text-xl font-bold text-white">ProjectFlow</h1>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="w-8 h-8 glass-morphism text-white/70 hover:text-white"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
              
              {isMobile && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="w-8 h-8 text-white/70 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
          
          {/* Navigation Menu */}
          <nav className="flex-1 space-y-2">
            {navigation.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              
              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className={cn(
                      "flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all cursor-pointer",
                      isActive
                        ? "bg-white/10 text-white backdrop-blur-sm"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    )}
                    onClick={isMobile ? onClose : undefined}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                    {item.name === "Projects" && activeProjects > 0 && (
                      <span className="ml-auto bg-indigo-500 text-white text-xs px-2 py-1 rounded-full">
                        {activeProjects}
                      </span>
                    )}
                    {item.name === "Tasks" && completedTasks > 0 && (
                      <span className="ml-auto bg-emerald-500 text-white text-xs px-2 py-1 rounded-full">
                        {completedTasks}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>
          
          {/* User Profile */}
          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="flex items-center space-x-3 px-4 py-3 glass-morphism rounded-xl">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback>
                  {user?.name?.split(" ").map((n: string) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user?.name || "Loading..."}
                </p>
                <p className="text-xs text-white/60 truncate">
                  {user?.email || ""}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-white/70 hover:text-white w-8 h-8"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
