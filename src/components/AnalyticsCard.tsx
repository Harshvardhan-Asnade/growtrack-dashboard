import { motion } from 'framer-motion';
import { TrendingUp, Award } from 'lucide-react';

interface AnalyticsCardProps {
  score: number;
  streak: number;
}

const AnalyticsCard = ({ score, streak }: AnalyticsCardProps) => {
  return (
    <motion.div 
      className="grid grid-cols-2 gap-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      {/* Positive Habits Card */}
      <div className="bento-card-green">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Completion Rate</p>
        <p className="text-2xl font-bold text-success">+{score}%</p>
      </div>

      {/* Streak Card */}
      <div className="bento-card-accent">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Award className="w-4 h-4 text-primary" />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Best Streak</p>
        <p className="text-2xl font-bold text-primary">{streak} days</p>
      </div>
    </motion.div>
  );
};

export default AnalyticsCard;
