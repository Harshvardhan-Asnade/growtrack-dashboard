
import { useMemo } from 'react';
import { useHabits } from '@/hooks/useHabits';
import { calculateScore } from '@/lib/habitData';
import AnalyticsCard from '@/components/AnalyticsCard';
import HabitBarsChart from '@/components/HabitBarsChart';
import MonthlyProgressCard from '@/components/MonthlyProgressCard';
import YearlyHeatmapCard from '@/components/YearlyHeatmapCard';
import { subDays, startOfWeek, endOfWeek, eachDayOfInterval, format, startOfMonth, startOfYear } from 'date-fns';
import { HabitLog } from '@/types';

const Analytics = () => {
    const { habits, logs, isLoading } = useHabits();

    const score = calculateScore(habits);
    const bestStreak = habits.length > 0 ? Math.max(...habits.map(h => h.bestStreak)) : 0;

    // --- Analytics Calculations (Copied from Index.tsx for standalone view) ---

    // 1. Daily Scores map
    const dailyScores = useMemo(() => {
        if (!logs || !habits.length) return {};
        const scores: Record<string, number> = {};
        const logsByDate: Record<string, HabitLog[]> = {};
        logs.forEach((l: HabitLog) => {
            if (!logsByDate[l.date]) logsByDate[l.date] = [];
            logsByDate[l.date].push(l);
        });

        Object.keys(logsByDate).forEach(dateStr => {
            const dayLogs = logsByDate[dateStr];
            const completed = dayLogs.filter(l => l.status === 'done').length;
            const total = habits.length;
            scores[dateStr] = total > 0 ? Math.round((completed / total) * 100) : 0;
        });
        return scores;
    }, [logs, habits]);

    // 2. Monthly Stats & Breakdown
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

        const colors = ['bg-emerald-500', 'bg-blue-500', 'bg-amber-500', 'bg-purple-500', 'bg-pink-500'];
        const breakdown = habits.map((h, i) => {
            const habitLogs = logs?.filter((l) => l.habit_id === h.id) || [];
            const completedCount = habitLogs.filter((l) => {
                const d = new Date(l.date);
                return l.status === 'done' && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
            }).length;
            const totalPossible = days.length;

            return {
                name: h.name,
                completed: completedCount,
                total: totalPossible,
                color: colors[i % colors.length]
            };
        });

        const trend = [];
        for (let i = 6; i >= 0; i--) {
            const endOfWeekDate = subDays(today, i * 7);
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

        return {
            monthlyStats: {
                completionRate: totalHabitsCount > 0 ? Math.round((totalCompleted / totalHabitsCount) * 100) : 0,
                lastMonthRate: 0,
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

    // 3. Yearly Heatmap Data
    const heatmapData = useMemo(() => {
        const data: { date: Date; score: number }[] = [];
        const today = new Date();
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
        return <div className="min-h-screen flex items-center justify-center">Loading analytics...</div>;
    }

    return (
        <div className="min-h-screen bg-background pb-20"> {/* pb-20 for bottom navbar */}
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
                    <p className="text-muted-foreground">Deep dive into your progress.</p>
                </div>

                <AnalyticsCard score={score} streak={bestStreak} />

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <MonthlyProgressCard stats={monthlyStats} breakdown={habitBreakdown} weeklyTrend={weeklyTrend} />
                    <HabitBarsChart habits={habits} logs={logs} />
                </div>

                <YearlyHeatmapCard data={heatmapData} />
            </div>
        </div>
    );
};

export default Analytics;
