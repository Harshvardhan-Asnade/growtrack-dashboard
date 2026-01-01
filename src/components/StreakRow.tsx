import { motion } from 'framer-motion';
import { Habit } from '@/lib/habitData';
import { Flame } from 'lucide-react';

interface StreakRowProps {
  habits: Habit[];
}

const StreakRow = ({ habits }: StreakRowProps) => {
  // Show top 3 streaks
  const topStreaks = [...habits]
    .filter(h => h.streak > 0)
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 3);

  return (
    <motion.div 
      className="flex items-center justify-center gap-3 flex-wrap"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      {topStreaks.map((habit, index) => (
        <motion.div
          key={habit.id}
          className="streak-badge"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + index * 0.1 }}
        >
          <span>{habit.icon}</span>
          <Flame className="w-3 h-3 text-warning" />
          <span className="text-foreground">{habit.streak}d</span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StreakRow;
