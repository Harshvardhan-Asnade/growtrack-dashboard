import { motion } from 'framer-motion';
import { Habit, HabitStatus } from '@/lib/habitData';

interface HabitIconProps {
  habit: Habit;
  isSelected: boolean;
  onClick: () => void;
}

const HabitIcon = ({ habit, isSelected, onClick }: HabitIconProps) => {
  const getStatusClass = (status: HabitStatus) => {
    switch (status) {
      case 'done':
        return 'status-done';
      case 'missed':
        return 'status-missed';
      default:
        return 'status-pending';
    }
  };

  return (
    <motion.button
      className={`habit-icon-container ${isSelected ? 'active' : ''}`}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      layout
    >
      <span className="text-xl">{habit.icon}</span>
      
      {/* Status indicator dot */}
      <motion.div 
        className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${getStatusClass(habit.status)}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
      />
    </motion.button>
  );
};

export default HabitIcon;
