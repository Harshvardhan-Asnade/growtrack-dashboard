import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Calendar, Target, Flame, Award } from 'lucide-react';

const MonthlyProgressCard = () => {
  const monthlyStats = {
    completionRate: 78,
    lastMonthRate: 72,
    totalCompleted: 156,
    totalHabits: 200,
    bestDay: 'Tuesday',
    worstDay: 'Saturday',
    perfectDays: 8,
    currentStreak: 12,
    longestStreak: 18,
  };

  const habitBreakdown = [
    { name: 'Morning Run', completed: 22, total: 31, color: 'bg-success' },
    { name: 'Gym', completed: 18, total: 31, color: 'bg-primary' },
    { name: 'DSA Study', completed: 25, total: 31, color: 'bg-warning' },
    { name: 'LeetCode', completed: 20, total: 31, color: 'bg-accent' },
    { name: 'LinkedIn', completed: 15, total: 31, color: 'bg-secondary' },
  ];

  const weeklyTrend = [65, 72, 78, 85, 80, 75, 82];
  const maxTrend = Math.max(...weeklyTrend);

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
          {weeklyTrend.map((value, i) => (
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
