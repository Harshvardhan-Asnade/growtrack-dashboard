import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { todayHabits, calculateScore, Habit } from '@/lib/habitData';
import GreetingCard from '@/components/GreetingCard';
import CalendarCard from '@/components/CalendarCard';
import TodayTodos from '@/components/TodayTodos';
import AnalyticsCard from '@/components/AnalyticsCard';
import HabitBarsChart from '@/components/HabitBarsChart';
import StreakCard from '@/components/StreakCard';
import QuoteCard from '@/components/QuoteCard';
import { subDays } from 'date-fns';

const Index = () => {
  const [habits, setHabits] = useState<Habit[]>(todayHabits);
  
  const score = calculateScore(habits);
  const bestStreak = Math.max(...habits.map(h => h.bestStreak));

  const handleToggle = (id: string) => {
    setHabits(prev => prev.map(h => 
      h.id === id 
        ? { ...h, status: h.status === 'done' ? 'pending' : 'done' as const }
        : h
    ));
  };

  // Generate mock calendar data
  const completedDays = useMemo(() => {
    const days: Date[] = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      if (Math.random() > 0.3) {
        days.push(subDays(today, i));
      }
    }
    return days;
  }, []);

  const partialDays = useMemo(() => {
    const days: Date[] = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      if (Math.random() > 0.7 && !completedDays.some(d => d.getDate() === subDays(today, i).getDate())) {
        days.push(subDays(today, i));
      }
    }
    return days;
  }, [completedDays]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-4">
          <GreetingCard />
          <TodayTodos habits={habits} onToggle={handleToggle} />
          <AnalyticsCard score={score} streak={bestStreak} />
          <CalendarCard completedDays={completedDays} partialDays={partialDays} />
          <HabitBarsChart habits={habits} />
          <StreakCard habits={habits} />
          <QuoteCard />
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden lg:grid grid-cols-12 gap-4">
          {/* Row 1 */}
          <motion.div 
            className="col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GreetingCard />
          </motion.div>
          
          <motion.div 
            className="col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <TodayTodos habits={habits} onToggle={handleToggle} />
          </motion.div>
          
          <motion.div 
            className="col-span-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CalendarCard completedDays={completedDays} partialDays={partialDays} />
          </motion.div>

          {/* Row 2 */}
          <motion.div 
            className="col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <AnalyticsCard score={score} streak={bestStreak} />
          </motion.div>

          <motion.div 
            className="col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <HabitBarsChart habits={habits} />
          </motion.div>
          
          <motion.div 
            className="col-span-4 space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <StreakCard habits={habits} />
            <QuoteCard />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Index;
