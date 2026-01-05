import { motion } from 'framer-motion';
import { Calendar, Target, Clock, ArrowUpRight } from 'lucide-react';
import { useFinance } from '@/hooks/useFinance';
import { format } from 'date-fns';

const EventsCard = () => {
  const { goals, isLoading } = useFinance();

  // Take top 2 upcoming goals
  const upcomingGoals = goals?.slice(0, 2) || [];
  const hasGoals = upcomingGoals.length > 0;

  return (
    <motion.div
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
    >
      <div className="section-header">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <h3 className="section-title">Active Goals</h3>
        </div>
        <span className="view-details">View All</span>
      </div>

      <div className="space-y-3">
        {!hasGoals && !isLoading && (
          <p className="text-sm text-muted-foreground">No active goals set.</p>
        )}
        {isLoading && <p className="text-xs text-muted-foreground">Loading goals...</p>}

        {upcomingGoals.map((goal, index) => (
          <motion.div
            key={goal.id}
            className="relative p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.05 }}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b from-blue-400 to-cyan-400`} />

            <div className="flex items-start justify-between pl-2">
              <div>
                <p className="text-sm font-semibold text-foreground">{goal.name}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {goal.deadline ? format(new Date(goal.deadline), 'd MMM') : 'No Date'}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Target className="w-3 h-3" />
                    ${goal.target_amount}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default EventsCard;
