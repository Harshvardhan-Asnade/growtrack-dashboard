import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Calendar, Target, Flame, Award } from 'lucide-react';

interface MonthlyProgressCardProps {
  stats?: {
    completionRate: number;
    lastMonthRate: number;
    totalCompleted: number;
    totalHabits: number;
    bestDay: string;
    worstDay: string;
    perfectDays: number;
    currentStreak: number;
    longestStreak: number;
  };
  breakdown?: { name: string; completed: number; total: number; color: string }[];
  weeklyTrend?: number[];
}

const MonthlyProgressCard = ({ stats, breakdown, weeklyTrend }: MonthlyProgressCardProps) => {
  const monthlyStats = stats || {
    completionRate: 0,
    lastMonthRate: 0,
    totalCompleted: 0,
    totalHabits: 0,
    bestDay: '-',
    worstDay: '-',
    perfectDays: 0,
    currentStreak: 0,
    longestStreak: 0,
  };

  const habitBreakdown = breakdown || [];
  const trendData = weeklyTrend || [0, 0, 0, 0, 0, 0, 0];
  const maxTrend = Math.max(...trendData, 100); // ensure scale

  const improvement = monthlyStats.completionRate - monthlyStats.lastMonthRate;
  const isImproved = improvement >= 0;

  return (
    <motion.div
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Monthly Progress</h3>
        </div>
        <span className="text-xs text-muted-foreground">January 2026</span>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-secondary/50 rounded-xl p-3">
          <div className="flex items-center gap-1 mb-1">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Completion</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold">{monthlyStats.completionRate}%</span>
            <div className={`flex items-center gap-0.5 text-xs ${isImproved ? 'text-success' : 'text-destructive'}`}>
              {isImproved ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(improvement)}%
            </div>
          </div>
        </div>

        <div className="bg-secondary/50 rounded-xl p-3">
          <div className="flex items-center gap-1 mb-1">
            <Award className="w-4 h-4 text-warning" />
            <span className="text-xs text-muted-foreground">Perfect Days</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold">{monthlyStats.perfectDays}</span>
            <span className="text-xs text-muted-foreground mb-1">days</span>
          </div>
        </div>
      </div>

      {/* Weekly Trend Mini Chart */}
      <div className="mb-4">
        <p className="text-xs text-muted-foreground mb-2">Weekly Trend</p>
        <div className="flex items-end gap-1 h-12">
          {trendData.map((value, i) => (
            <motion.div
              key={i}
              className="flex-1 bg-primary/20 rounded-t-sm relative overflow-hidden"
              initial={{ height: 0 }}
              animate={{ height: `${(value / maxTrend) * 100}%` }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <div
                className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-sm"
                style={{ height: `${(value / maxTrend) * 100}%` }}
              />
            </motion.div>
          ))}
        </div>
        <div className="flex justify-between mt-1">
          {['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'].map((w, i) => (
            <span key={i} className="text-[10px] text-muted-foreground">{w}</span>
          ))}
        </div>
      </div>

      {/* Habit Breakdown */}
      <div>
        <p className="text-xs text-muted-foreground mb-2">Habit Breakdown</p>
        <div className="space-y-2">
          {habitBreakdown.map((habit, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-xs w-20 truncate">{habit.name}</span>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${habit.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(habit.completed / habit.total) * 100}%` }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                />
              </div>
              <span className="text-xs text-muted-foreground w-8">{Math.round((habit.completed / habit.total) * 100)}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Best/Worst Days */}
      <div className="flex gap-3 mt-4 pt-3 border-t border-border/50">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-success" />
          <span className="text-xs text-muted-foreground">Best:</span>
          <span className="text-xs font-medium">{monthlyStats.bestDay}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-destructive" />
          <span className="text-xs text-muted-foreground">Needs work:</span>
          <span className="text-xs font-medium">{monthlyStats.worstDay}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default MonthlyProgressCard;
