import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const GreetingCard = () => {
  const now = new Date();
  const hour = now.getHours();
  
  let greeting = 'Good Morning';
  let emoji = '☀️';
  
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
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-2xl font-bold text-foreground mb-1">
        Happy {dayName} <span className="inline-block animate-pulse">{emoji}</span>
      </h1>
      <p className="text-sm text-muted-foreground mb-5">
        {format(now, 'd MMM yyyy, h:mm a')}
      </p>

      <button className="btn-primary w-full mb-3">
        <Plus className="w-4 h-4" />
        New Habit
      </button>

      <button className="btn-outline w-full">
        Browse Popular Habits
      </button>
    </motion.div>
  );
};

export default GreetingCard;
