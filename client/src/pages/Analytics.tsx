import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Target, Clock, CheckCircle } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { ProgressChart } from "@/components/ProgressChart";
import { formatDuration } from "@/lib/utils";

export default function Analytics() {
  const { data: analytics } = useQuery<{
    activeProjects: number;
    completedProjects: number;
    overdueTasks: number;
    completedTasks: number;
    totalFocusTime: number;
  }>({
    queryKey: ["/api/analytics"],
  });

  // Sample chart data (in a real app, this would come from the API)
  const monthlyData = [12, 15, 18, 22, 25, 28, 32, 29, 35, 38, 42, 45];
  const monthlyLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const weeklyData = [3, 5, 4, 7, 6, 8, 2];
  const weeklyLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
        <p className="text-white/60">Track your productivity and project progress</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Projects"
          value={(analytics?.activeProjects || 0) + (analytics?.completedProjects || 0)}
          change="+3 this month"
          changeType="positive"
          icon={Target}
          iconColor="bg-blue-500/20 text-blue-400"
        />
        <StatsCard
          title="Completed Tasks"
          value={analytics?.completedTasks || 0}
          change="+24 this week"
          changeType="positive"
          icon={CheckCircle}
          iconColor="bg-emerald-500/20 text-emerald-400"
        />
        <StatsCard
          title="Total Focus Time"
          value={formatDuration(analytics?.totalFocusTime || 0)}
          change="+2.5h this week"
          changeType="positive"
          icon={Clock}
          iconColor="bg-purple-500/20 text-purple-400"
        />
        <StatsCard
          title="Completion Rate"
          value="87%"
          change="+5% from last month"
          changeType="positive"
          icon={TrendingUp}
          iconColor="bg-amber-500/20 text-amber-400"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Progress */}
        <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
          <h3 className="text-lg font-bold text-white mb-4">Monthly Progress</h3>
          <div className="h-64">
            <ProgressChart
              data={monthlyData}
              labels={monthlyLabels}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
          <h3 className="text-lg font-bold text-white mb-4">Weekly Activity</h3>
          <div className="h-64">
            <ProgressChart
              data={weeklyData}
              labels={weeklyLabels}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Status Breakdown */}
        <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
          <h3 className="text-lg font-bold text-white mb-4">Project Status</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white/60">Active</span>
              <span className="text-blue-400 font-medium">{analytics?.activeProjects || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/60">Completed</span>
              <span className="text-emerald-400 font-medium">{analytics?.completedProjects || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/60">Overdue Tasks</span>
              <span className="text-red-400 font-medium">{analytics?.overdueTasks || 0}</span>
            </div>
          </div>
        </div>

        {/* Productivity Metrics */}
        <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
          <h3 className="text-lg font-bold text-white mb-4">Productivity</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Tasks per Day</span>
                <span className="text-white">4.2</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-cyan-600 h-2 rounded-full"
                  style={{ width: "84%" }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Focus Sessions</span>
                <span className="text-white">2.8/day</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full"
                  style={{ width: "70%" }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">On-time Delivery</span>
                <span className="text-white">92%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-green-600 h-2 rounded-full"
                  style={{ width: "92%" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Goals */}
        <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
          <h3 className="text-lg font-bold text-white mb-4">Monthly Goals</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Complete Projects</span>
                <span className="text-white">8/10</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full"
                  style={{ width: "80%" }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Focus Hours</span>
                <span className="text-white">42/50h</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-amber-500 to-orange-600 h-2 rounded-full"
                  style={{ width: "84%" }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Team Collaboration</span>
                <span className="text-white">15/20</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full"
                  style={{ width: "75%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
