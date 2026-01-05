import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { Plus, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface GreetingCardProps {
  onNewHabit?: () => void;
}

const GreetingCard = ({ onNewHabit }: GreetingCardProps) => {
  const { signOut, user, profile } = useAuth();
  const now = new Date();
  const hour = now.getHours();

  let greeting = 'Good Morning';
  let emoji = '☀️';

  // Use first name if available
  const name = profile?.full_name?.split(' ')[0] || profile?.username || 'Grower';

  if (hour >= 12 && hour < 17) {
    greeting = 'Good Afternoon';
    emoji = '🌤️';
  } else if (hour >= 17 && hour < 21) {
    greeting = 'Good Evening';
    emoji = '🌅';
  } else if (hour >= 21 || hour < 5) {
    greeting = 'Good Night';
    emoji = '🌙';
  }

  const dayName = format(now, 'EEEE');

  return (
    <motion.div
      className="bento-card relative" // Added relative for positioning
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-base font-semibold text-foreground mb-0.5">
            {greeting}, {name} <span className="inline-block animate-pulse">{emoji}</span>
          </h1>
          <p className="text-[10px] text-muted-foreground mb-2">
            {format(now, 'd MMM yyyy, h:mm a')}
          </p>
        </div>
        <button
          onClick={() => signOut()}
          className="text-muted-foreground hover:text-foreground p-1"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      <button
        onClick={onNewHabit}
        className="btn-primary w-full mb-1.5 text-xs py-1.5"
      >
        <Plus className="w-3 h-3" />
        New Habit
      </button>

      <button className="btn-outline w-full text-xs py-1.5">
        Browse Popular Habits
      </button>
    </motion.div>
  );
};

export default GreetingCard;
