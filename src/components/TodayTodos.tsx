import { motion } from 'framer-motion';
import { Check, Clock, Trash2, Pencil } from 'lucide-react';
import { AppHabit } from '@/types';

interface TodayTodosProps {
  habits: AppHabit[];
  onToggle: (id: string) => void;
  onDelete?: (id: string) => void;
  onEdit?: (habit: AppHabit) => void;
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

const habitTimes: Record<string, string> = {
  running: '06:00am',
  gym: '07:00am',
  bath: '07:45am',
  college: '09:00am',
  dsa: '05:00pm',
  leetcode: '07:00pm',
  linkedin: '09:00pm',
};

const TodayTodos = ({ habits, onToggle, onDelete, onEdit }: TodayTodosProps) => {
  return (
    <motion.div
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-foreground">Today's Habits</h3>

      </div>

      <div className="space-y-0.5 border border-border rounded-xl p-1.5">
        {habits.map((habit, index) => (
          <motion.div
            key={habit.id}
            className="todo-item group relative"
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
              <p className="font-medium text-xs text-foreground truncate">{habit.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                  <Clock className="w-2.5 h-2.5" />
                  {habitTimes[habit.id] || 'Anytime'}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {onEdit && (
                <button
                  className="opacity-0 group-hover:opacity-100 p-1.5 text-muted-foreground hover:text-primary transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(habit);
                  }}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}

              {onDelete && (
                <button
                  className="opacity-0 group-hover:opacity-100 p-1.5 text-muted-foreground hover:text-destructive transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm('Delete this habit?')) onDelete(habit.id);
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Checkbox */}
              {habit.status === 'done' ? (
                <div className="checkbox-done">
                  <Check className="w-3 h-3 text-white" />
                </div>
              ) : (
                <div className="checkbox-pending" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TodayTodos;
