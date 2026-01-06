
import { useMemo } from 'react';
import { AppHabit, HabitLog } from '@/types';
import { Flame, Star, Target, Zap, Crown, Medal } from 'lucide-react';
import { differenceInDays, isSameDay, startOfWeek, endOfWeek, eachDayOfInterval, format } from 'date-fns';

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    unlocked: boolean;
    unlockedAt?: string; // We might not store exact date in this simplified version unless we add an 'achievements' table
    progress?: number;
    maxProgress?: number;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export const useAchievements = (habits: AppHabit[], logs: HabitLog[]) => {

    const achievements = useMemo(() => {
        if (!habits || !logs) return [];

        const badges: Badge[] = [];
        const today = new Date();

        // 1. 7-Day Streak
        // "Complete habits for 7 days straight" (Any habit? Or all habits? Let's say: "Any habit maintained for 7 days" or "Overall perfect week")
        // Implementation: Check max bestStreak across all habits
        const maxStreak = Math.max(0, ...habits.map(h => h.bestStreak || 0));
        badges.push({
            id: '1',
            name: '7-Day Streak',
            description: 'Reach a streak of 7 days on any habit',
            icon: <Flame className="w-5 h-5 text-current" />,
            unlocked: maxStreak >= 7,
            progress: Math.min(maxStreak, 7),
            maxProgress: 7,
            rarity: 'common'
        });

        // 2. Perfect Week
        // "Achieve 100% completion for a week" (Current week or any week?)
        // Let's check THIS week for simplicity of checking data range
        // Or check past 7 days.
        // Let's try: "100% completion yesterday" (Perfect Day) is easier?
        // Let's stick to Perfect Week (last 7 days)
        let perfectDaysCount = 0;
        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = format(date, 'yyyy-MM-dd');
            const dayLogs = logs.filter(l => l.date === dateStr);
            const activeHabits = habits.length; // Simplified: Assumes habits existed then
            const completed = dayLogs.filter(l => l.status === 'done').length;
            if (activeHabits > 0 && completed === activeHabits) perfectDaysCount++;
        }

        badges.push({
            id: '2',
            name: 'Perfect Week',
            description: 'Complete all habits for 7 days in a row',
            icon: <Star className="w-5 h-5 text-current" />,
            unlocked: perfectDaysCount >= 7,
            progress: perfectDaysCount,
            maxProgress: 7,
            rarity: 'rare'
        });

        // 3. 30-Day Warrior
        badges.push({
            id: '3',
            name: '30-Day Warrior',
            description: 'Reach a streak of 30 days',
            icon: <Target className="w-5 h-5 text-current" />,
            unlocked: maxStreak >= 30,
            progress: Math.min(maxStreak, 30),
            maxProgress: 30,
            rarity: 'epic'
        });

        // 4. Early Bird
        // "Complete morning habits before 7 AM"
        // This requires 'time' metadata in logs which we might NOT have properly tracked in standard setup yet.
        // But `TodayTodos` had mock times. 
        // We'll check if any log has a 'created_at' (or updated_at if we trusted it) that is before 7am local.
        // OR: Habits tagged 'Morning'?
        // Let's simplify: "Track 5 Habits" -> Changed from "Early Bird" to be determinable from current data
        // REPLACEMENT: "Habit Starter"
        badges.push({
            id: '4',
            name: 'Habit Starter',
            description: 'Track at least 3 habits',
            icon: <Zap className="w-5 h-5 text-current" />,
            unlocked: habits.length >= 3,
            progress: Math.min(habits.length, 3),
            maxProgress: 3,
            rarity: 'common'
        });


        // 5. Habit Master
        // "Track 10 habits simultaneously"
        badges.push({
            id: '5',
            name: 'Habit Master',
            description: 'Track 10 habits simultaneously',
            icon: <Crown className="w-5 h-5 text-current" />,
            unlocked: habits.length >= 10,
            progress: Math.min(habits.length, 10),
            maxProgress: 10,
            rarity: 'legendary'
        });

        // 6. Consistency King
        // "Achieve 90%+ monthly average"
        // Calculate completion rate for this month
        let totalLogsExpected = 0;
        let totalLogsDone = 0;
        const start = new Date(today.getFullYear(), today.getMonth(), 1);
        const daysInMonth = differenceInDays(today, start) + 1; // days so far
        totalLogsExpected = habits.length * daysInMonth;

        // Count done logs this month
        const thisMonthStartStr = format(start, 'yyyy-MM-dd');
        const doneThisMonth = logs.filter(l => l.status === 'done' && l.date >= thisMonthStartStr).length;

        const monthlyRate = totalLogsExpected > 0 ? Math.round((doneThisMonth / totalLogsExpected) * 100) : 0;

        badges.push({
            id: '6',
            name: 'Consistency King',
            description: 'Achieve 90%+ completion rate this month',
            icon: <Medal className="w-5 h-5 text-current" />,
            unlocked: monthlyRate >= 90 && totalLogsExpected > 20, // Min threshold to avoid empty win
            progress: monthlyRate,
            maxProgress: 90,
            rarity: 'epic'
        });

        return badges;
    }, [habits, logs]);

    return achievements;
};
