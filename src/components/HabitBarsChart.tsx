import { motion } from 'framer-motion';
import { Habit } from '@/lib/habitData';

interface HabitBarsChartProps {
  habits: Habit[];
}

const barColors: Record<string, string> = {
  running: 'bg-orange-400',
  gym: 'bg-blue-400',
  bath: 'bg-cyan-400',
  college: 'bg-purple-400',
  dsa: 'bg-amber-400',
  leetcode: 'bg-emerald-400',
  linkedin: 'bg-sky-400',
};

const HabitBarsChart = ({ habits }: HabitBarsChartProps) => {
  // Calculate completion rate for each habit (mock weekly data)
  const habitRates = habits.map(habit => ({
    ...habit,
    rate: Math.floor(Math.random() * 40) + 60, // 60-100%
  }));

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
        <span className="view-details">This Week</span>
      </div>

      <div className="flex items-end justify-between gap-2 h-32 mt-4">
        {habitRates.map((habit, index) => (
          <motion.div
            key={habit.id}
            className="habit-bar flex-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.05 }}
          >
            {/* Bar */}
            <div className="progress-bar bg-secondary/50 w-full">
              <motion.div
                className={`progress-bar-fill ${barColors[habit.id] || 'bg-primary'}`}
                initial={{ height: 0 }}
                animate={{ height: `${(habit.rate / maxRate) * 100}%` }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.05, ease: "easeOut" }}
              />
            </div>
            
            {/* Label */}
            <span className="text-lg mt-2">{habit.icon}</span>
            <span className="text-[10px] text-muted-foreground">{habit.rate}%</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default HabitBarsChart;
