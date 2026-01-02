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
import LevelCard from '@/components/LevelCard';
import CommunityCard from '@/components/CommunityCard';
import WrappedCard from '@/components/WrappedCard';
import MobileAppCard from '@/components/MobileAppCard';
import EventsCard from '@/components/EventsCard';
import WeekSummaryCard from '@/components/WeekSummaryCard';
import IntegrationsCard from '@/components/IntegrationsCard';
import WeatherMoodCard from '@/components/WeatherMoodCard';
import MonthlyProgressCard from '@/components/MonthlyProgressCard';
import YearlyHeatmapCard from '@/components/YearlyHeatmapCard';
import AchievementsCard from '@/components/AchievementsCard';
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

  // Week summary data
  const weekSummary = {
    completed: 38,
    missed: 6,
    pending: 5,
    avgScore: 78,
    bestDay: 'Tuesday',
    totalHabits: 49,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Mobile Layout */}
        <div className="xl:hidden space-y-4">
          <GreetingCard />
          <LevelCard level={3} xp={720} maxXp={1000} />
          <TodayTodos habits={habits} onToggle={handleToggle} />
          <AnalyticsCard score={score} streak={bestStreak} />
          <WeekSummaryCard {...weekSummary} />
          <CalendarCard completedDays={completedDays} partialDays={partialDays} />
          <MonthlyProgressCard />
          <YearlyHeatmapCard />
          <AchievementsCard />
          <HabitBarsChart habits={habits} />
          <WeatherMoodCard />
          <StreakCard habits={habits} />
          <CommunityCard />
          <EventsCard />
          <div className="grid grid-cols-2 gap-4">
            <WrappedCard />
            <IntegrationsCard />
          </div>
          <MobileAppCard />
          <QuoteCard />
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden xl:grid grid-cols-12 gap-4 auto-rows-min">
          {/* Row 1 */}
          <div className="col-span-3 space-y-4">
            <GreetingCard />
            <LevelCard level={3} xp={720} maxXp={1000} />
          </div>
          
          <div className="col-span-3">
            <CalendarCard completedDays={completedDays} partialDays={partialDays} />
          </div>
          
          <div className="col-span-4">
            <TodayTodos habits={habits} onToggle={handleToggle} />
          </div>
          
          <div className="col-span-2 space-y-4">
            <WeatherMoodCard />
            <IntegrationsCard />
          </div>

          {/* Row 2 */}
          <div className="col-span-3">
            <CommunityCard />
          </div>

          <div className="col-span-3">
            <WeekSummaryCard {...weekSummary} />
          </div>
          
          <div className="col-span-4">
            <StreakCard habits={habits} />
          </div>
          
          <div className="col-span-2">
            <WrappedCard />
          </div>

          {/* Row 3 */}
          <div className="col-span-3">
            <AnalyticsCard score={score} streak={bestStreak} />
          </div>

          <div className="col-span-3">
            <MonthlyProgressCard />
          </div>
          
          <div className="col-span-4">
            <AchievementsCard />
          </div>
          
          <div className="col-span-2">
            <MobileAppCard />
          </div>

          {/* Row 4 */}
          <div className="col-span-6">
            <YearlyHeatmapCard />
          </div>
          
          <div className="col-span-6">
            <HabitBarsChart habits={habits} />
          </div>

          {/* Row 5 */}
          <div className="col-span-6">
            <EventsCard />
          </div>
          
          <div className="col-span-4">
            <StreakCard habits={habits} />
          </div>

          <div className="col-span-2 space-y-4">
            <WrappedCard />
          </div>

          {/* Row 6 */}
          <div className="col-span-12">
            <QuoteCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
