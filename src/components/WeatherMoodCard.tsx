import { motion } from 'framer-motion';
import { CheckCircle2, Circle, TrendingUp } from 'lucide-react';
import { useHabits } from '@/hooks/useHabits';
import { calculateScore } from '@/lib/habitData';

const WeatherMoodCard = () => {
  const { habits } = useHabits();

  // Calculate daily stats
  const total = habits.length;
  const completed = habits.filter(h => h.status === 'done').length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Message logic
  let message = "Let's get started! 🚀";
  if (percentage > 0) message = "Good start! Keep going. 🌱";
  if (percentage >= 50) message = "Halfway there! You got this. 🔥";
  if (percentage >= 80) message = "Almost done! Finish strong. 💪";
  if (percentage === 100 && total > 0) message = "All done! Amazing work. 🎉";

  return (
    <motion.div
      className="bento-card bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      {/* Background decoration */}
      <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-green-300 to-emerald-400 rounded-full opacity-30 blur-xl" />

      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Daily Progress</p>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
              <span className="text-3xl font-bold text-foreground">{percentage}%</span>
            </div>
          </div>
          {percentage === 100 ? <span className="text-4xl">🌟</span> : <span className="text-4xl">📈</span>}
        </div>

        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-xs text-muted-foreground">{completed} Done</span>
          </div>
          <div className="flex items-center gap-1">
            <Circle className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{total - completed} Left</span>
          </div>
        </div>

        <p className="text-xs font-medium text-foreground bg-white/60 rounded-lg px-2.5 py-1.5 inline-block">
          {message}
        </p>
      </div>
    </motion.div>
  );
};

export default WeatherMoodCard;
