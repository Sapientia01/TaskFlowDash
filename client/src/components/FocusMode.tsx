import { useState, useEffect } from "react";
import { Play, Pause, Square, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDuration } from "@/lib/utils";
import { FOCUS_DURATIONS } from "@/lib/constants";

interface FocusModeProps {
  onStart?: () => void;
  onComplete?: () => void;
}

export function FocusMode({ onStart, onComplete }: FocusModeProps) {
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(FOCUS_DURATIONS.pomodoro * 60); // in seconds
  const [initialTime, setInitialTime] = useState(FOCUS_DURATIONS.pomodoro * 60);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && !isPaused) {
      interval = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
            setIsActive(false);
            setIsPaused(false);
            onComplete?.();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, isPaused, onComplete]);

  const startTimer = (duration: number) => {
    const seconds = duration * 60;
    setTimeLeft(seconds);
    setInitialTime(seconds);
    setIsActive(true);
    setIsPaused(false);
    onStart?.();
  };

  const pauseTimer = () => {
    setIsPaused(true);
  };

  const resumeTimer = () => {
    setIsPaused(false);
  };

  const stopTimer = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(initialTime);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = ((initialTime - timeLeft) / initialTime) * 100;

  return (
    <Card className="glass-morphism-dark border-white/10 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <Brain className="w-5 h-5" />
          <span>Focus Mode</span>
          {isActive && (
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse-soft" />
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="text-center">
        <div className="relative w-32 h-32 mx-auto mb-6">
          <div className="w-full h-full glass-morphism rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold text-white">
              {formatTime(timeLeft)}
            </span>
          </div>
          
          {isActive && (
            <svg className="absolute inset-0 w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="60"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="60"
                stroke="#10b981"
                strokeWidth="4"
                fill="none"
                strokeDasharray={377}
                strokeDashoffset={377 - (377 * progress) / 100}
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
          )}
        </div>

        {!isActive ? (
          <div className="space-y-3">
            <p className="text-white/60 text-sm mb-4">Choose a focus duration</p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => startTimer(FOCUS_DURATIONS.pomodoro)}
                variant="outline"
                className="glass-morphism border-white/20 text-white hover:bg-white/10"
              >
                Pomodoro<br />
                <span className="text-xs">25 min</span>
              </Button>
              <Button
                onClick={() => startTimer(FOCUS_DURATIONS.shortBreak)}
                variant="outline"
                className="glass-morphism border-white/20 text-white hover:bg-white/10"
              >
                Short Break<br />
                <span className="text-xs">5 min</span>
              </Button>
              <Button
                onClick={() => startTimer(FOCUS_DURATIONS.longBreak)}
                variant="outline"
                className="glass-morphism border-white/20 text-white hover:bg-white/10"
              >
                Long Break<br />
                <span className="text-xs">15 min</span>
              </Button>
              <Button
                onClick={() => startTimer(FOCUS_DURATIONS.custom)}
                variant="outline"
                className="glass-morphism border-white/20 text-white hover:bg-white/10"
              >
                Custom<br />
                <span className="text-xs">30 min</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex justify-center space-x-2">
            {isPaused ? (
              <Button
                onClick={resumeTimer}
                className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
              >
                <Play className="w-4 h-4 mr-2" />
                Resume
              </Button>
            ) : (
              <Button
                onClick={pauseTimer}
                variant="outline"
                className="glass-morphism border-white/20 text-white hover:bg-white/10"
              >
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </Button>
            )}
            <Button
              onClick={stopTimer}
              variant="destructive"
              className="bg-red-500/20 border-red-500/20 text-red-400 hover:bg-red-500/30"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
