import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { calculateScore, Habit } from '@/lib/habitData';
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

  const handleToggle = (id: string, currentStatus: any) => {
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
    const logsByDate: Record<string, any[]> = {};
    logs.forEach((l: any) => {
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
      const dayLogs = logs?.filter((l: any) => l.date === dateStr) || [];

      totalCompleted += dayLogs.filter((l: any) => l.status === 'done').length;
      totalMissed += dayLogs.filter((l: any) => l.status === 'missed').length;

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
    let totalHabitsCount = habits.length * days.length;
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

      const dayLogs = logs?.filter((l: any) => l.date === dateStr) || [];
      totalCompleted += dayLogs.filter((l: any) => l.status === 'done').length;
    });

    // Calculate Breakdown
    const colors = ['bg-success', 'bg-primary', 'bg-warning', 'bg-accent', 'bg-secondary'];
    const breakdown = habits.map((h, i) => {
      const habitLogs = logs?.filter((l: any) => l.habit_id === h.id) || [];
      const completedCount = habitLogs.filter((l: any) => {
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
    const totalCompleted = logs?.filter((l: any) => l.status === 'done').length || 0;
    const xp = totalCompleted * 10;

    // Levels: 
    // 1: 0 - 500
    // 2: 501 - 1500 (1000 diff)
    // 3: 1501 - 3000 (1500 diff)
    // 4: 3001 - 5000 (2000 diff)

    let level = 1;
    let maxXp = 500;
    let currentLevelXp = xp;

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
    <div className="space-y-6">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <GreetingCard onNewHabit={() => setIsCreateModalOpen(true)} />
        <div className="flex gap-2">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="hidden md:flex items-center gap-2 btn-primary"
          >
            <span>+ New Habit</span>
          </button>
        </div>
      </div>

      {/* 2. Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <AnalyticsCard score={score} streak={bestStreak} />
        <LevelCard stats={levelStats} />
        <FinancialSummaryCard />
        <WeatherMoodCard />
      </div>

      {/* 3. Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Left Column: Habits & Daily Actions */}
        <div className="xl:col-span-2 space-y-6">
          {/* Today's Habits */}
          {hasHabits ? (
            <TodayTodos habits={habits} onToggle={(id) => {
              const habit = habits.find(h => h.id === id);
              if (habit) handleToggle(id, habit.status);
            }} onDelete={deleteHabit} />
          ) : (
            <div className="flex flex-col items-center justify-center p-8 border border-dashed rounded-2xl bg-card/50 text-muted-foreground">
              <p className="mb-4">No habits being tracked yet.</p>
              <div className="flex gap-3">
                <button onClick={() => seedHabits()} className="px-4 py-2 bg-secondary rounded-lg text-sm font-medium hover:bg-secondary/80">
                  Load Examples
                </button>
                <button onClick={() => setIsCreateModalOpen(true)} className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90">
                  Create First Habit
                </button>
              </div>
            </div>
          )}

          {/* Weekly Summary */}
          <WeekSummaryCard {...weekSummary} />

          {/* Charts & Trends */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MonthlyProgressCard stats={monthlyStats} breakdown={habitBreakdown} weeklyTrend={weeklyTrend} />
            <HabitBarsChart habits={habits} logs={logs} />
          </div>

          {/* Heatmap */}
          <YearlyHeatmapCard data={heatmapData} />
        </div>

        {/* Right Column: Secondary Widgets */}
        <div className="space-y-4">
          <CalendarCard completedDays={completedDays} partialDays={partialDays} />
          <StreakCard habits={habits} />
          <AchievementsCard />

          <div className="grid grid-cols-2 gap-4">
            <WrappedCard />
            <IntegrationsCard />
          </div>

          <CommunityCard />
          <EventsCard />
          <MobileAppCard />
          <QuoteCard />
        </div>
      </div>

      <CreateHabitModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
};

export default Index;
