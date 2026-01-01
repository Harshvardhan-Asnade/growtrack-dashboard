import { motion } from 'framer-motion';
import { format, startOfMonth, getDay, getDaysInMonth } from 'date-fns';

interface MonthlyViewProps {
  data: { date: Date; score: number }[];
}

const MonthlyView = ({ data }: MonthlyViewProps) => {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const startDayOfWeek = getDay(monthStart);
  const daysInMonth = getDaysInMonth(today);
  
  // Create calendar grid
  const calendarDays: (null | { date: Date; score: number })[] = [];
  
  // Add empty cells for days before month starts
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarDays.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(today.getFullYear(), today.getMonth(), day);
    const dayData = data.find(d => d.date.getDate() === day);
    calendarDays.push(dayData || null);
  }

  const getScoreClass = (score: number | undefined) => {
    if (score === undefined) return 'heatmap-empty';
    if (score >= 90) return 'heatmap-perfect';
    if (score >= 70) return 'heatmap-good';
    return 'heatmap-weak';
  };

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass-card-elevated p-4">
        {/* Month header */}
        <div className="text-center mb-4">
          <h3 className="text-sm font-medium text-foreground">
            {format(today, 'MMMM yyyy')}
          </h3>
        </div>

        {/* Week day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day, i) => (
            <div key={i} className="text-center text-xs text-muted-foreground py-1">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {calendarDays.map((dayData, index) => (
            <motion.div
              key={index}
              className="aspect-square flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.01 }}
            >
              {dayData ? (
                <div 
                  className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-medium ${getScoreClass(dayData.score)} ${
                    dayData.score >= 90 ? 'text-success-foreground' :
                    dayData.score >= 70 ? 'text-warning-foreground' :
                    'text-destructive-foreground'
                  }`}
                  title={`${format(dayData.date, 'MMM d')}: ${dayData.score}%`}
                >
                  {dayData.date.getDate()}
                </div>
              ) : (
                <div className="w-6 h-6" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-border/30">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm heatmap-perfect" />
            <span className="text-[10px] text-muted-foreground">90%+</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm heatmap-good" />
            <span className="text-[10px] text-muted-foreground">70-89%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm heatmap-weak" />
            <span className="text-[10px] text-muted-foreground">&lt;70%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MonthlyView;
