import { motion } from 'framer-motion';
import { DayData } from '@/lib/habitData';
import { format } from 'date-fns';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface WeeklyViewProps {
  data: DayData[];
}

const WeeklyView = ({ data }: WeeklyViewProps) => {
  const habits = data[0]?.habits || [];
  
  // Calculate stats
  const avgScore = Math.round(data.reduce((sum, d) => sum + d.score, 0) / data.length);
  
  // Find best and worst habits
  const habitStats = habits.map(habit => {
    const completions = data.filter(d => 
      d.habits.find(h => h.id === habit.id)?.status === 'done'
    ).length;
    return { ...habit, completions, rate: (completions / data.length) * 100 };
  });
  
  const bestHabit = habitStats.reduce((a, b) => a.rate > b.rate ? a : b);
  const worstHabit = habitStats.reduce((a, b) => a.rate < b.rate ? a : b);

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="glass-card p-3 text-center">
          <span className="text-xs text-muted-foreground">Consistency</span>
          <p className="text-lg font-bold text-gradient">{avgScore}%</p>
        </div>
        <div className="glass-card p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-success" />
            <span className="text-xs text-muted-foreground">Best</span>
          </div>
          <span className="text-lg">{bestHabit.icon}</span>
        </div>
        <div className="glass-card p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingDown className="w-3 h-3 text-destructive" />
            <span className="text-xs text-muted-foreground">Focus</span>
          </div>
          <span className="text-lg">{worstHabit.icon}</span>
        </div>
      </div>

      {/* Matrix */}
      <div className="glass-card-elevated p-4 overflow-x-auto">
        {/* Header row with habit icons */}
        <div className="flex items-center gap-1 mb-2 pl-12">
          {habits.map(habit => (
            <div key={habit.id} className="w-8 h-8 flex items-center justify-center text-sm">
              {habit.icon}
            </div>
          ))}
          <div className="w-12 text-center text-xs text-muted-foreground ml-2">Score</div>
        </div>

        {/* Day rows */}
        {data.map((day, index) => (
          <motion.div 
            key={day.date.toISOString()}
            className="flex items-center gap-1 py-1.5 border-b border-border/30 last:border-0"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            {/* Day label */}
            <div className="w-12 text-xs text-muted-foreground">
              {format(day.date, 'EEE')}
            </div>

            {/* Habit status cells */}
            {day.habits.map(habit => (
              <div 
                key={habit.id}
                className="w-8 h-8 flex items-center justify-center"
              >
                <div className={`w-3 h-3 rounded-full ${
                  habit.status === 'done' ? 'status-done' :
                  habit.status === 'missed' ? 'status-missed' :
                  'status-pending'
                }`} />
              </div>
            ))}

            {/* Daily score */}
            <div className={`w-12 text-center text-xs font-medium ml-2 ${
              day.score >= 90 ? 'text-success' :
              day.score >= 70 ? 'text-warning' :
              'text-destructive'
            }`}>
              {day.score}%
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WeeklyView;
