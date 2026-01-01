import { motion } from 'framer-motion';
import { format, startOfMonth, getDaysInMonth, getDay, isSameDay, isToday, subMonths, addMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface CalendarCardProps {
  completedDays: Date[];
  partialDays: Date[];
}

const CalendarCard = ({ completedDays, partialDays }: CalendarCardProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const monthStart = startOfMonth(currentMonth);
  const daysInMonth = getDaysInMonth(currentMonth);
  const startDayOfWeek = getDay(monthStart);

  const calendarDays: (number | null)[] = [];
  
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarDays.push(null);
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const getDayClass = (day: number | null) => {
    if (!day) return '';
    
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    
    if (isToday(date)) return 'calendar-day-active';
    if (completedDays.some(d => isSameDay(d, date))) return 'calendar-day-done';
    if (partialDays.some(d => isSameDay(d, date))) return 'calendar-day-partial';
    return 'calendar-day-empty';
  };

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // Calculate improvement (mock data)
  const improvement = '+3.2%';

  return (
    <motion.div 
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">
          {format(currentMonth, 'MMMM, yyyy')}
        </h3>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-1.5 rounded-full bg-primary text-primary-foreground"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Week headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day, i) => (
          <div key={i} className="text-center text-xs text-muted-foreground py-1 font-medium">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => (
          <motion.div
            key={index}
            className="flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.01 }}
          >
            {day ? (
              <div className={getDayClass(day)}>
                {day}
              </div>
            ) : (
              <div className="w-8 h-8" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer stat */}
      <p className="text-xs text-success font-medium mt-4">
        {improvement} from last month
      </p>
    </motion.div>
  );
};

export default CalendarCard;
