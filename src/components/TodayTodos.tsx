import { motion } from 'framer-motion';
import { Check, Clock, MapPin } from 'lucide-react';
import { Habit } from '@/lib/habitData';

interface TodayTodosProps {
  habits: Habit[];
  onToggle: (id: string) => void;
}

const habitColors: Record<string, string> = {
  running: 'bg-orange-100',
  gym: 'bg-blue-100',
  bath: 'bg-cyan-100',
  college: 'bg-purple-100',
  dsa: 'bg-amber-100',
  leetcode: 'bg-emerald-100',
  linkedin: 'bg-sky-100',
};

const habitLocations: Record<string, string> = {
  running: 'Outdoors',
  gym: 'Fitness Center',
  bath: 'Home',
  college: 'Campus',
  dsa: 'Study Room',
  leetcode: 'Home',
  linkedin: 'Anywhere',
};

const habitTimes: Record<string, string> = {
  running: '06:00am',
  gym: '07:00am',
  bath: '07:45am',
  college: '09:00am',
  dsa: '05:00pm',
  leetcode: '07:00pm',
  linkedin: '09:00pm',
};

const TodayTodos = ({ habits, onToggle }: TodayTodosProps) => {
  return (
    <motion.div 
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="section-header">
        <h3 className="section-title">Today's Habits</h3>
        <span className="view-details">View Details</span>
      </div>

      <div className="space-y-1 border border-border rounded-xl p-2">
        {habits.map((habit, index) => (
          <motion.div
            key={habit.id}
            className="todo-item"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            onClick={() => onToggle(habit.id)}
          >
            {/* Icon */}
            <div className={`todo-icon ${habitColors[habit.id] || 'bg-secondary'}`}>
              {habit.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-foreground truncate">{habit.name}</p>
              <div className="flex items-center gap-3 mt-0.5">
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {habitTimes[habit.id]}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  {habitLocations[habit.id]}
                </span>
              </div>
            </div>

            {/* Checkbox */}
            {habit.status === 'done' ? (
              <div className="checkbox-done">
                <Check className="w-3 h-3 text-white" />
              </div>
            ) : (
              <div className="checkbox-pending" />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TodayTodos;
