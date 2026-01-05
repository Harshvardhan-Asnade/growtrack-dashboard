import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { calculateScore } from '@/lib/habitData';
import { AppHabit, HabitLog, HabitStatus } from '@/types';
import { useHabits } from '@/hooks/useHabits';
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
import { subDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, format, startOfMonth, endOfMonth, startOfYear, isAfter } from 'date-fns';

import CreateHabitModal from '@/components/CreateHabitModal';
import FinancialSummaryCard from '@/components/FinancialSummaryCard';

const Index = () => {
  const { habits, logs, toggleHabit, seedHabits, isLoading, hasHabits, deleteHabit } = useHabits();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const score = calculateScore(habits);
  const bestStreak = habits.length > 0 ? Math.max(...habits.map(h => h.bestStreak)) : 0;



  const handleToggle = (id: string, currentStatus: HabitStatus) => {
    // Optimistically toggle or wait for mutation
    // Here we pass the current status to the mutation to decide the next status
    toggleHabit(id, currentStatus);
  };

  // --- Analytics Calculations ---

  // 1. Daily Scores map (Date string -> Score)
  const dailyScores = useMemo(() => {
    if (!logs || !habits.length) return {};

    const scores: Record<string, number> = {};
    // Group logs by date
    const logsByDate: Record<string, HabitLog[]> = {};
    logs.forEach((l: HabitLog) => {
      if (!logsByDate[l.date]) logsByDate[l.date] = [];
      logsByDate[l.date].push(l);
    });

    Object.keys(logsByDate).forEach(dateStr => {
      const dayLogs = logsByDate[dateStr];
      const completed = dayLogs.filter(l => l.status === 'done').length;
      // Assumption: Total habits for history is same as current habits count (simplification)
      // Ideally we should track active habits per day, but for now using current count is okay.
      const total = habits.length;
      scores[dateStr] = total > 0 ? Math.round((completed / total) * 100) : 0;
    });
    return scores;
  }, [logs, habits]);

  // 2. Calendar Data
  const { completedDays, partialDays } = useMemo(() => {
    const completed: Date[] = [];
    const partial: Date[] = [];

    Object.entries(dailyScores).forEach(([dateStr, dayScore]) => {
      const date = new Date(dateStr);
      if (dayScore >= 80) completed.push(date);
      else if (dayScore > 0) partial.push(date);
    });

    return { completedDays: completed, partialDays: partial };
  }, [dailyScores]);

  // 3. Week Summary
  const weekSummary = useMemo(() => {
    const today = new Date();
    const start = startOfWeek(today);
    const end = today; // up to today

    const daysInWeek = eachDayOfInterval({ start, end });
    let totalCompleted = 0;
    let totalMissed = 0;
    let totalScore = 0;
    let daysWithHabits = 0;

    daysInWeek.forEach(day => {
      const dateStr = format(day, 'yyyy-MM-dd');
      const dayLogs = logs?.filter((l) => l.date === dateStr) || [];

      totalCompleted += dayLogs.filter((l) => l.status === 'done').length;
      totalMissed += dayLogs.filter((l) => l.status === 'missed').length;

      if (dailyScores[dateStr] !== undefined) {
        totalScore += dailyScores[dateStr];
        daysWithHabits++;
      }
    });

    const pending = (habits.length * daysInWeek.length) - (totalCompleted + totalMissed);
    // naive pending calc

    // Best Day calculation
    let maxScore = -1;
    let bestDayName = '-';
    daysInWeek.forEach(day => {
      const s = dailyScores[format(day, 'yyyy-MM-dd')] || 0;
      if (s > maxScore) {
        maxScore = s;
        bestDayName = format(day, 'EEEE');
      }
    });

    return {
      completed: totalCompleted,
      missed: totalMissed,
      pending: Math.max(0, pending),
      avgScore: daysWithHabits > 0 ? Math.round(totalScore / daysWithHabits) : 0,
      bestDay: bestDayName === '-' ? format(today, 'EEEE') : bestDayName,
      totalHabits: habits.length * 7,
    };
  }, [logs, dailyScores, habits]);

  // 4. Monthly Stats & Breakdown
  const { monthlyStats, habitBreakdown, weeklyTrend } = useMemo(() => {
    const today = new Date();
    const start = startOfMonth(today);
    const days = eachDayOfInterval({ start, end: today });

    let totalCompleted = 0;
    const totalHabitsCount = habits.length * days.length;
    let perfectDays = 0;
    let bestDayName = '-';
    let worstDayName = '-';
    let maxScore = -1;
    let minScore = 101;

    days.forEach(day => {
      const dateStr = format(day, 'yyyy-MM-dd');
      const s = dailyScores[dateStr] || 0;

      if (s >= 100) perfectDays++;
      if (s > maxScore) { maxScore = s; bestDayName = format(day, 'EEEE'); }
      if (s < minScore && dailyScores[dateStr] !== undefined) { minScore = s; worstDayName = format(day, 'EEEE'); }

      const dayLogs = logs?.filter((l) => l.date === dateStr) || [];
      totalCompleted += dayLogs.filter((l) => l.status === 'done').length;
    });

    // Calculate Breakdown
    const colors = ['bg-success', 'bg-primary', 'bg-warning', 'bg-accent', 'bg-secondary'];
    const breakdown = habits.map((h, i) => {
      const habitLogs = logs?.filter((l) => l.habit_id === h.id) || [];
      const completedCount = habitLogs.filter((l) => {
        const d = new Date(l.date);
        return l.status === 'done' && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
      }).length;
      // Total possible is days so far in month? Or total days in month? 
      // Usually "progress" implies target for the month. Let's say days so far.
      const totalPossible = days.length;

      return {
        name: h.name,
        completed: completedCount,
        total: totalPossible,
        color: colors[i % colors.length]
      };
    });

    // Calculate Weekly Trend (last 7 weeks)
    const trend = [];
    for (let i = 6; i >= 0; i--) {
      const endOfWeekDate = subDays(today, i * 7);
      const startOfWeekDate = subDays(endOfWeekDate, 6);
      // actually let's just grab 7 arbitrary points or "weeks" ending today? 
      // Implementation: Average score of each of the last 7 weeks.

      let weekScoreSum = 0;
      let daysCount = 0;
      for (let d = 0; d < 7; d++) {
        const day = subDays(endOfWeekDate, d);
        const s = dailyScores[format(day, 'yyyy-MM-dd')];
        if (s !== undefined) {
          weekScoreSum += s;
          daysCount++;
        }
      }
      trend.push(daysCount > 0 ? Math.round(weekScoreSum / daysCount) : 0);
    }
    // Reverse to show oldest to newest? Loop went 6..0 so (today-42days) to (today). 
    // i=6 => 6 weeks ago. i=0 => this week.
    // So order is correct: [Week-6, ..., Week-0]

    return {
      monthlyStats: {
        completionRate: totalHabitsCount > 0 ? Math.round((totalCompleted / totalHabitsCount) * 100) : 0,
        lastMonthRate: 0, // TODO: Calculate last month
        totalCompleted,
        totalHabits: totalHabitsCount,
        bestDay: bestDayName,
        worstDay: worstDayName === '-' ? 'None' : worstDayName,
        perfectDays,
        currentStreak: 0,
        longestStreak: 0,
      },
      habitBreakdown: breakdown,
      weeklyTrend: trend
    };
  }, [logs, dailyScores, habits]);

  // 5. XP & Level
  const levelStats = useMemo(() => {
    // Simple Gamification: 10 XP per completed habit
    const totalCompleted = logs?.filter((l) => l.status === 'done').length || 0;
    const xp = totalCompleted * 10;

    // Levels: 
    // 1: 0 - 500
    // 2: 501 - 1500 (1000 diff)
    // 3: 1501 - 3000 (1500 diff)
    // 4: 3001 - 5000 (2000 diff)

    let level = 1;
    let maxXp = 500;
    const currentLevelXp = xp;

    if (xp > 500) { level = 2; maxXp = 1500; }
    if (xp > 1500) { level = 3; maxXp = 3000; }
    if (xp > 3000) { level = 4; maxXp = 5000; }
    if (xp > 5000) { level = 5; maxXp = 10000; }

    return {
      level,
      xp, // Total XP
      maxXp
    };
  }, [logs]);

  // 6. Yearly Heatmap Data
  const heatmapData = useMemo(() => {
    const data: { date: Date; score: number }[] = [];
    const today = new Date();
    // Generate last 365 days or from start of year? Let's do start of year.
    const start = startOfYear(today);
    const days = eachDayOfInterval({ start, end: today });

    days.forEach(day => {
      const dateStr = format(day, 'yyyy-MM-dd');
      data.push({
        date: day,
        score: dailyScores[dateStr] || 0
      });
    });
    return data;
  }, [dailyScores]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading habits...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Mobile Layout */}
        <div className="xl:hidden space-y-4">
          <GreetingCard onNewHabit={() => setIsCreateModalOpen(true)} />
          <LevelCard stats={levelStats} />
          {hasHabits ? (
            <TodayTodos habits={habits} onToggle={(id) => {
              const habit = habits.find(h => h.id === id);
              if (habit) handleToggle(id, habit.status);
            }} onDelete={deleteHabit} />
          ) : (
            <button onClick={() => seedHabits()} className="w-full btn-primary py-3">
              Start Tracking Habits
            </button>
          )}
          <AnalyticsCard score={score} streak={bestStreak} />
          <WeekSummaryCard {...weekSummary} />
          <CalendarCard completedDays={completedDays} partialDays={partialDays} />
          <MonthlyProgressCard stats={monthlyStats} breakdown={habitBreakdown} weeklyTrend={weeklyTrend} />
          <YearlyHeatmapCard data={heatmapData} />
          <AchievementsCard />
          <HabitBarsChart habits={habits} logs={logs} />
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
          {/* Row 1: Daily Overview & Actions */}
          <div className="col-span-3 space-y-3">
            <GreetingCard onNewHabit={() => setIsCreateModalOpen(true)} />
            <FinancialSummaryCard />
            <AnalyticsCard score={score} streak={bestStreak} />
            <LevelCard stats={levelStats} />
          </div>

          <div className="col-span-3">
            {hasHabits ? (
              <TodayTodos habits={habits} onToggle={(id) => {
                const habit = habits.find(h => h.id === id);
                if (habit) handleToggle(id, habit.status);
              }} onDelete={deleteHabit} />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 border rounded-xl bg-card text-card-foreground shadow-sm">
                <p className="mb-4 text-sm text-muted-foreground">No habits found.</p>
                <div className="flex gap-2">
                  <button onClick={() => seedHabits()} className="btn-primary px-4 py-2 text-xs">
                    Seed Default
                  </button>
                  <button onClick={() => setIsCreateModalOpen(true)} className="btn-outline px-4 py-2 text-xs">
                    Create Custom
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="col-span-3">
            <MonthlyProgressCard stats={monthlyStats} breakdown={habitBreakdown} weeklyTrend={weeklyTrend} />
          </div>

          <div className="col-span-3">
            <CalendarCard completedDays={completedDays} partialDays={partialDays} />
          </div>

          {/* Row 2: Progress & Social */}
          <div className="col-span-2 space-y-3">
            <WeatherMoodCard />
            <IntegrationsCard />
          </div>

          <div className="col-span-4">
            <WeekSummaryCard {...weekSummary} />
          </div>

          <div className="col-span-3">
            <StreakCard habits={habits} />
          </div>

          <div className="col-span-3">
            <CommunityCard />
          </div>

          {/* Row 3: Achievements & Goals */}
          <div className="col-span-6">
            <AchievementsCard />
          </div>

          <div className="col-span-6">
            <WrappedCard />
          </div>

          {/* Row 4: Data Visualization */}
          <div className="col-span-12">
            <YearlyHeatmapCard data={heatmapData} />
          </div>

          {/* Row 5: Habit Analysis */}
          <div className="col-span-12">
            <HabitBarsChart habits={habits} logs={logs} />
          </div>

          {/* Row 6: Secondary Features */}
          <div className="col-span-6">
            <EventsCard />
          </div>

          <div className="col-span-6">
            <MobileAppCard />
          </div>

          {/* Row 7: Inspirational Footer */}
          <div className="col-span-12">
            <QuoteCard />
          </div>
        </div>
      </div>
      <CreateHabitModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
};

export default Index;
