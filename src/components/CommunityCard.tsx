import { motion } from 'framer-motion';
import { Heart, Users, TrendingUp } from 'lucide-react';

interface CommunityHabit {
  id: string;
  name: string;
  icon: string;
  likes: string;
  trending?: boolean;
}

const communityHabits: CommunityHabit[] = [
  { id: '1', name: 'We go jimmmm!!', icon: '💪', likes: '4.2k', trending: true },
  { id: '2', name: 'The 5am club', icon: '⏰', likes: '5.4k' },
  { id: '3', name: 'Daily meditation', icon: '🧘', likes: '3.1k' },
];

const CommunityCard = () => {
  return (
    <motion.div 
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <div className="section-header">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          <h3 className="section-title">Should Do!</h3>
        </div>
        <span className="view-details">View Details</span>
      </div>

      <div className="space-y-2">
        {communityHabits.map((habit, index) => (
          <motion.div
            key={habit.id}
            className="flex items-center gap-3 p-2.5 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
          >
            <span className="text-xl">{habit.icon}</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{habit.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Heart className="w-3 h-3 text-destructive fill-destructive" />
                <span className="text-xs text-muted-foreground">{habit.likes} love this</span>
              </div>
            </div>
            {habit.trending && (
              <div className="flex items-center gap-1 px-2 py-0.5 bg-success/10 rounded-full">
                <TrendingUp className="w-3 h-3 text-success" />
                <span className="text-[10px] font-medium text-success">Hot</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CommunityCard;
