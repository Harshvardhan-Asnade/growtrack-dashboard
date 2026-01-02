import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Award } from 'lucide-react';
import { useMemo } from 'react';

interface YearlyHeatmapCardProps {
  data?: { date: Date; score: number }[];
}

const YearlyHeatmapCard = ({ data = [] }: YearlyHeatmapCardProps) => {
  // Use passed data or fallback to empty
  const yearData = useMemo(() => {
    if (data.length > 0) return data;

    // Fallback/Empty state mock default to avoid empty chart if no data yet (optional)
    // For now let's just use the passed data. If likely empty, we might want to keep the mock or show empty state.
    // Let's keep the mock generation ONLY if data is empty, to look good for demo?
    // User said "connect fully", so let's try to infer from passed data.
    return data;
  }, [data]);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-emerald-500';
    if (score >= 70) return 'bg-emerald-400/70';
    if (score >= 50) return 'bg-amber-400/70';
    if (score >= 30) return 'bg-orange-400/60';
    return 'bg-red-400/50';
  };

  const consistencyPercentage = useMemo(() => {
    const goodDays = yearData.filter(d => d.score >= 70).length;
    return Math.round((goodDays / yearData.length) * 100);
  }, [yearData]);

  const bestMonths = useMemo(() => {
    const monthScores: { [key: number]: number[] } = {};
    yearData.forEach(d => {
      const month = d.date.getMonth();
      if (!monthScores[month]) monthScores[month] = [];
      monthScores[month].push(d.score);
    });

    const avgByMonth = Object.entries(monthScores).map(([month, scores]) => ({
      month: parseInt(month),
      avg: scores.reduce((a, b) => a + b, 0) / scores.length
    }));

    return avgByMonth.sort((a, b) => b.avg - a.avg).slice(0, 2);
  }, [yearData]);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Group data by weeks for GitHub-style display
  const weeks = useMemo(() => {
    const result: { date: Date; score: number }[][] = [];
    let currentWeek: { date: Date; score: number }[] = [];

    yearData.forEach((day, index) => {
      currentWeek.push(day);
      if (day.date.getDay() === 6 || index === yearData.length - 1) {
        result.push(currentWeek);
        currentWeek = [];
      }
    });

    return result;
  }, [yearData]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-2xl p-4 border border-border shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Yearly Overview</h3>
        </div>
        <span className="text-xs text-muted-foreground">{new Date().getFullYear()}</span>
      </div>

      {/* Stats Row */}
      <div className="flex gap-4 mb-4">
        <div className="flex-1 bg-muted/30 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-xl font-bold text-foreground">{consistencyPercentage}%</p>
          <p className="text-xs text-muted-foreground">Consistency</p>
        </div>
        <div className="flex-1 bg-muted/30 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-sm font-bold text-foreground">
            {monthNames[bestMonths[0]?.month]}, {monthNames[bestMonths[1]?.month]}
          </p>
          <p className="text-xs text-muted-foreground">Best Months</p>
        </div>
      </div>

      {/* GitHub-style Heatmap */}
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-[2px] min-w-max">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-[2px]">
              {week.map((day, dayIndex) => (
                <motion.div
                  key={dayIndex}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: weekIndex * 0.01, duration: 0.2 }}
                  className={`w-2.5 h-2.5 rounded-sm ${getScoreColor(day.score)} hover:ring-2 hover:ring-primary/50 cursor-pointer transition-all`}
                  title={`${day.date.toLocaleDateString()}: ${day.score}%`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <span className="text-xs text-muted-foreground">Less</span>
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-sm bg-red-400/50" />
          <div className="w-2.5 h-2.5 rounded-sm bg-orange-400/60" />
          <div className="w-2.5 h-2.5 rounded-sm bg-amber-400/70" />
          <div className="w-2.5 h-2.5 rounded-sm bg-emerald-400/70" />
          <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
        </div>
        <span className="text-xs text-muted-foreground">More</span>
      </div>
    </motion.div>
  );
};

export default YearlyHeatmapCard;
