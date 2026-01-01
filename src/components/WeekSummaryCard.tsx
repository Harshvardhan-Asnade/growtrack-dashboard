import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Clock, Target, Flame, Calendar } from 'lucide-react';

interface WeekSummaryProps {
  completed: number;
  missed: number;
  pending: number;
  avgScore: number;
  bestDay: string;
  totalHabits: number;
}

const WeekSummaryCard = ({ completed, missed, pending, avgScore, bestDay, totalHabits }: WeekSummaryProps) => {
  return (
    <motion.div 
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="section-header mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <h3 className="section-title">This Week</h3>
        </div>
        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
          Summary
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-2.5 rounded-xl bg-success/10">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle2 className="w-4 h-4 text-success" />
          </div>
          <p className="text-lg font-bold text-success">{completed}</p>
          <p className="text-[10px] text-muted-foreground">Completed</p>
        </div>
        <div className="text-center p-2.5 rounded-xl bg-destructive/10">
          <div className="flex items-center justify-center gap-1 mb-1">
            <XCircle className="w-4 h-4 text-destructive" />
          </div>
          <p className="text-lg font-bold text-destructive">{missed}</p>
          <p className="text-[10px] text-muted-foreground">Missed</p>
        </div>
        <div className="text-center p-2.5 rounded-xl bg-warning/10">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="w-4 h-4 text-warning" />
          </div>
          <p className="text-lg font-bold text-warning">{pending}</p>
          <p className="text-[10px] text-muted-foreground">Pending</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <span className="text-xs text-muted-foreground">Avg Score</span>
          <span className="text-sm font-bold text-foreground">{avgScore}%</span>
        </div>
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-warning" />
          <span className="text-xs text-muted-foreground">Best</span>
          <span className="text-sm font-bold text-foreground">{bestDay}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeekSummaryCard;
