import { motion } from 'framer-motion';
import { format, startOfMonth, getDaysInMonth, getDay, isSameDay, isToday, subMonths, addMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface CalendarCardProps {
  completedDays: Date[];
  partialDays: Date[];
  onDateClick?: (date: Date) => void;
}

const CalendarCard = ({ completedDays, partialDays, onDateClick }: CalendarCardProps) => {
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

    let classes = '';
    if (isToday(date)) classes = 'calendar-day-active';
    else if (completedDays.some(d => isSameDay(d, date))) classes = 'calendar-day-done';
    else if (partialDays.some(d => isSameDay(d, date))) classes = 'calendar-day-partial';
    else classes = 'calendar-day-empty';

    if (onDateClick) {
      classes += ' cursor-pointer hover:opacity-80';
    }
    return classes;
  };

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // Calculate improvement
  const improvement = (() => {
    // Current Month Rate
    const completedCount = completedDays.filter(d => d.getMonth() === currentMonth.getMonth() && d.getFullYear() === currentMonth.getFullYear()).length;
    // We need total passed days in month to calculate rate properly or just compare absolute counts?
    // Let's compare average completion vs last month.
    // Simplify: Compare "Completed Days" count vs Last Month's Completed Days count (for same day of month?)
    // Actually, let's just use a simple metric: (This Month Rate - Last Month Rate)

    // Since we only passed 'completedDays' as a list, we can filter them.
    const lastMonth = subMonths(currentMonth, 1);
    const lastMonthCompleted = completedDays.filter(d => d.getMonth() === lastMonth.getMonth() && d.getFullYear() === lastMonth.getFullYear()).length;

    const diff = completedCount - lastMonthCompleted;
    const sign = diff >= 0 ? '+' : '';
    const percentDiff = lastMonthCompleted > 0 ? Math.round((diff / lastMonthCompleted) * 100) : 100;

    // If no data for last month, maybe show just "X completed"
    if (lastMonthCompleted === 0 && completedCount === 0) return "0%";
    if (lastMonthCompleted === 0) return `${completedCount} days`;

    return `${sign}${percentDiff}%`;
  })();

  const handleDayClick = (day: number | null) => {
    if (!day || !onDateClick) return;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    onDateClick(date);
  };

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
            onClick={() => handleDayClick(day)}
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
