import { motion } from 'framer-motion';
import { format, subDays, addDays, isToday } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DateSelectorProps {
  date: Date;
  onDateChange: (date: Date) => void;
}

const DateSelector = ({ date, onDateChange }: DateSelectorProps) => {
  const handlePrevDay = () => onDateChange(subDays(date, 1));
  const handleNextDay = () => {
    if (!isToday(date)) {
      onDateChange(addDays(date, 1));
    }
  };

  return (
    <motion.div 
      className="flex items-center justify-center gap-3"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <button
        onClick={handlePrevDay}
        className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 text-muted-foreground" />
      </button>
      
      <div className="text-center min-w-[120px]">
        <p className="text-sm font-medium text-foreground">
          {isToday(date) ? 'Today' : format(date, 'EEEE')}
        </p>
        <p className="text-xs text-muted-foreground">
          {format(date, 'MMM d, yyyy')}
        </p>
      </div>

      <button
        onClick={handleNextDay}
        disabled={isToday(date)}
        className="p-2 rounded-lg hover:bg-muted/50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </button>
    </motion.div>
  );
};

export default DateSelector;
