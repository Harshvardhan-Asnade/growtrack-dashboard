import { motion } from 'framer-motion';
import { AppHabit, HabitLog } from '@/types';
import { useMemo } from 'react';
import { subDays, isAfter } from 'date-fns';

interface HabitBarsChartProps {
  habits: AppHabit[];
  logs?: HabitLog[];
}

const colors = ['bg-orange-400', 'bg-blue-400', 'bg-cyan-400', 'bg-purple-400', 'bg-amber-400', 'bg-emerald-400', 'bg-sky-400'];

const HabitBarsChart = ({ habits, logs = [] }: HabitBarsChartProps) => {

  const habitRates = useMemo(() => {
    const today = new Date();
    const startOfWeek = subDays(today, 7); // Last 7 days including today? Or start of calendar week? Let's do Rolling 7 days.

    return habits.map((habit, index) => {
      // Filter logs for this habit in the last 7 days
      const recentLogs = logs.filter((l) => {
        return l.habit_id === habit.id &&
          l.status === 'done' &&
          isAfter(new Date(l.date), startOfWeek);
      });

      const completedCount = recentLogs.length;
      const totalDays = 7;
      const rate = Math.round((completedCount / totalDays) * 100);

      return {
        ...habit,
        rate: rate,
        color: colors[index % colors.length]
      };
    });
  }, [habits, logs]);

  const maxRate = 100;

  return (
    <motion.div
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <div className="section-header">
        <h3 className="section-title">Weekly Progress</h3>
        <span className="view-details">Last 7 Days</span>
      </div>

      <div className="flex items-end justify-between gap-2 h-32 mt-4">
        {habitRates.map((habit, index) => (
          <motion.div
            key={habit.id}
            className="habit-bar flex-1 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.05 }}
          >
            {/* Bar */}
            <div className="progress-bar bg-secondary/50 w-full rounded-t-lg overflow-hidden relative flex-1">
              <motion.div
                className={`absolute bottom-0 w-full ${habit.color}`}
                initial={{ height: 0 }}
                animate={{ height: `${(habit.rate / maxRate) * 100}%` }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.05, ease: "easeOut" }}
              />
            </div>

            {/* Label */}
            <span className="text-xl mt-2">{habit.icon}</span>
            <span className="text-[10px] text-muted-foreground">{habit.rate}%</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default HabitBarsChart;
