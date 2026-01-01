import { motion, AnimatePresence } from 'framer-motion';
import { Habit } from '@/lib/habitData';
import { Flame, Trophy, X } from 'lucide-react';

interface HabitCardProps {
  habit: Habit | null;
  onClose: () => void;
}

const HabitCard = ({ habit, onClose }: HabitCardProps) => {
  if (!habit) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="glass-card-elevated p-4 mt-4"
        initial={{ opacity: 0, height: 0, marginTop: 0 }}
        animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
        exit={{ opacity: 0, height: 0, marginTop: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{habit.icon}</span>
            <div>
              <h3 className="font-semibold text-foreground">{habit.name}</h3>
              <span className={`text-xs font-medium ${
                habit.status === 'done' ? 'text-success' : 
                habit.status === 'missed' ? 'text-destructive' : 
                'text-muted-foreground'
              }`}>
                {habit.status === 'done' ? '✓ Completed' : 
                 habit.status === 'missed' ? '✗ Missed' : 
                 '○ Pending'}
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Metrics */}
        {habit.metrics && (
          <div className="glass-card p-3 mb-3">
            <span className="text-xs text-muted-foreground">{habit.metrics.label}</span>
            <p className="text-lg font-semibold text-foreground">{habit.metrics.value}</p>
          </div>
        )}

        {/* Streaks */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-card p-3 flex items-center gap-2">
            <Flame className="w-4 h-4 text-warning" />
            <div>
              <span className="text-xs text-muted-foreground">Current</span>
              <p className="text-sm font-semibold">{habit.streak} days</p>
            </div>
          </div>
          <div className="glass-card p-3 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-primary" />
            <div>
              <span className="text-xs text-muted-foreground">Best</span>
              <p className="text-sm font-semibold">{habit.bestStreak} days</p>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default HabitCard;
