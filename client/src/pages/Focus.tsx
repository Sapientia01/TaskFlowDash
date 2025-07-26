import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { type FocusSession } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { FocusMode } from "@/components/FocusMode";
import { Brain, Clock, Target, TrendingUp } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { formatDuration } from "@/lib/utils";

export default function Focus() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: focusSessions = [] } = useQuery<FocusSession[]>({
    queryKey: ["/api/focus-sessions"],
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

  const createFocusSessionMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/focus-sessions", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/focus-sessions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics"] });
    },
  });

  const updateFocusSessionMutation = useMutation({
    mutationFn: async ({ id, ...data }: any) => {
      const response = await apiRequest("PATCH", `/api/focus-sessions/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/focus-sessions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics"] });
      toast({
        title: "Great job!",
        description: "Focus session completed successfully!",
      });
    },
  });

  const [currentSession, setCurrentSession] = useState<any>(null);

  const handleStartFocus = () => {
    const sessionData = {
      duration: 25, // Pomodoro default
      type: "pomodoro",
      status: "active",
      userId: "default-user",
    };

    createFocusSessionMutation.mutate(sessionData, {
      onSuccess: (session) => {
        setCurrentSession(session);
        toast({
          title: "Focus session started!",
          description: "Stay focused and productive!",
        });
      },
    });
  };

  const handleCompleteFocus = () => {
    if (currentSession) {
      updateFocusSessionMutation.mutate({
        id: currentSession.id,
        status: "completed",
        completedAt: new Date(),
      });
      setCurrentSession(null);
    }
  };

  // Calculate stats
  const totalSessions = focusSessions.length;
  const completedSessions = focusSessions.filter((s) => s.status === "completed").length;
  const totalFocusTime = analytics?.totalFocusTime || 0;
  const completionRate = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0;

  // Recent sessions
  const recentSessions = focusSessions
    .filter((s) => s.status === "completed")
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Focus Mode</h1>
        <p className="text-white/60">Boost your productivity with focused work sessions</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Sessions"
          value={totalSessions}
          change="+5 this week"
          changeType="positive"
          icon={Brain}
          iconColor="bg-purple-500/20 text-purple-400"
        />
        <StatsCard
          title="Completed"
          value={completedSessions}
          change={`${completionRate}% rate`}
          changeType="positive"
          icon={Target}
          iconColor="bg-emerald-500/20 text-emerald-400"
        />
        <StatsCard
          title="Total Time"
          value={formatDuration(totalFocusTime)}
          change="+2.5h this week"
          changeType="positive"
          icon={Clock}
          iconColor="bg-blue-500/20 text-blue-400"
        />
        <StatsCard
          title="Streak"
          value="7 days"
          change="Personal best!"
          changeType="positive"
          icon={TrendingUp}
          iconColor="bg-amber-500/20 text-amber-400"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Focus Timer */}
        <div className="lg:col-span-2">
          <FocusMode
            onStart={handleStartFocus}
            onComplete={handleCompleteFocus}
          />
        </div>

        {/* Session History */}
        <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
          <h3 className="text-lg font-bold text-white mb-4">Recent Sessions</h3>
          
          {recentSessions.length > 0 ? (
            <div className="space-y-3">
              {recentSessions.map((session: any) => (
                <div
                  key={session.id}
                  className="glass-morphism p-3 rounded-xl border border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium capitalize">
                        {session.type}
                      </span>
                      <p className="text-white/60 text-sm">
                        {formatDuration(session.duration)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 text-sm">Completed</span>
                      <p className="text-white/60 text-xs">
                        {new Date(session.completedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Brain className="w-12 h-12 text-white/40 mx-auto mb-3" />
              <p className="text-white/60 text-sm">
                No completed sessions yet.<br />
                Start your first focus session!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tips and Motivation */}
      <div className="glass-morphism-dark p-6 rounded-2xl backdrop-blur-xl">
        <h3 className="text-lg font-bold text-white mb-4">Focus Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-morphism p-4 rounded-xl">
            <h4 className="font-semibold text-white mb-2">Eliminate Distractions</h4>
            <p className="text-white/60 text-sm">
              Turn off notifications and create a quiet workspace for maximum focus.
            </p>
          </div>
          <div className="glass-morphism p-4 rounded-xl">
            <h4 className="font-semibold text-white mb-2">Take Regular Breaks</h4>
            <p className="text-white/60 text-sm">
              Use the Pomodoro technique: 25 minutes of focus, then a 5-minute break.
            </p>
          </div>
          <div className="glass-morphism p-4 rounded-xl">
            <h4 className="font-semibold text-white mb-2">Set Clear Goals</h4>
            <p className="text-white/60 text-sm">
              Define what you want to accomplish during each focus session.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
