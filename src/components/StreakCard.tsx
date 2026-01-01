import { motion } from 'framer-motion';
import { Flame, Zap } from 'lucide-react';
import { Habit } from '@/lib/habitData';

interface StreakCardProps {
  habits: Habit[];
}

const StreakCard = ({ habits }: StreakCardProps) => {
  const topStreaks = [...habits]
    .filter(h => h.streak > 0)
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 4);

  const totalStreak = topStreaks.reduce((sum, h) => sum + h.streak, 0);

  return (
    <motion.div 
      className="bento-card-accent"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
          <Flame className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-semibold">Active Streaks</h3>
          <p className="text-xs text-muted-foreground">{totalStreak} total days</p>
        </div>
      </div>

      <div className="space-y-2">
        {topStreaks.map((habit, index) => (
          <motion.div
            key={habit.id}
            className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.05 }}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{habit.icon}</span>
              <span className="text-sm text-foreground">{habit.name}</span>
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-primary">
              <Zap className="w-3 h-3" />
              {habit.streak}d
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StreakCard;
