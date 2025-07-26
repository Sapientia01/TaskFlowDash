import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Project, type Task } from "@shared/schema";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";

export default function Projects() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Fetch tasks for all projects at once to avoid hooks in map
  const projectTasksQueries = filteredProjects.map(project => 
    useQuery<Task[]>({
      queryKey: ["/api/projects", project.id, "tasks"],
      enabled: !!project.id,
    })
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
          <p className="text-white/60">Manage all your projects in one place</p>
        </div>
        
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 floating-action"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/60" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 glass-morphism bg-transparent text-white placeholder-white/50 border-white/20 focus:border-indigo-500"
          />
        </div>
        
        <Button
          variant="outline"
          className="glass-morphism border-white/20 text-white hover:bg-white/10"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="space-y-4">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project, index) => {
            const tasks = projectTasksQueries[index]?.data || [];
            
            return (
              <ProjectCard
                key={project.id}
                project={project}
                tasks={tasks}
                onClick={() => {
                  // Navigate to project detail
                }}
              />
            );
          })
        ) : (
          <div className="text-center py-12">
            <div className="glass-morphism-dark p-8 rounded-2xl backdrop-blur-xl max-w-md mx-auto">
              <h3 className="text-xl font-bold text-white mb-2">No projects found</h3>
              <p className="text-white/60 mb-6">
                {searchQuery
                  ? "No projects match your search criteria."
                  : "Get started by creating your first project."}
              </p>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </div>
          </div>
        )}
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
