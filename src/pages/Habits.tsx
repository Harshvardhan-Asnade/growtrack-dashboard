
import { useState, useMemo } from 'react';
import { useHabits } from '@/hooks/useHabits';
import { AppHabit, HabitStatus, HabitLog } from '@/types';
import TodayTodos from '@/components/TodayTodos';
import CreateHabitModal from '@/components/CreateHabitModal';
import EditHabitModal from '@/components/EditHabitModal';
import HabitCompletionModal from '@/components/HabitCompletionModal';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import CalendarCard from '@/components/CalendarCard';
import EditDailyHabitsModal from '@/components/EditDailyHabitsModal';
import { format } from 'date-fns';

const Habits = () => {
    const { habits, logs, toggleHabit, deleteHabit, isLoading } = useHabits();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isCompletionModalOpen, setIsCompletionModalOpen] = useState(false);
    const [selectedHabitForCompletion, setSelectedHabitForCompletion] = useState<AppHabit | null>(null);

    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedHabitForEdit, setSelectedHabitForEdit] = useState<AppHabit | null>(null);

    // Calculate daily scores for calendar visualization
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


    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">Loading habits...</div>;
    }

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Habits</h1>
                        <p className="text-muted-foreground">Manage your habits and view history.</p>
                    </div>
                    <Button onClick={() => setIsCreateModalOpen(true)} className="gap-2">
                        <Plus className="w-4 h-4" /> New Habit
                    </Button>
                </div>

                {/* Active Habits List */}
                <TodayTodos
                    habits={habits}
                    onToggle={(id) => {
                        const habit = habits.find(h => h.id === id);
                        if (!habit) return;

                        if (habit.questions_enabled && habit.status !== 'done') {
                            setSelectedHabitForCompletion(habit);
                            setIsCompletionModalOpen(true);
                        } else {
                            toggleHabit(id, habit.status);
                        }
                    }}
                    onDelete={deleteHabit}
                    onEdit={(habit) => {
                        setSelectedHabitForEdit(habit);
                        setIsEditModalOpen(true);
                    }}
                />

                {/* History Calendar */}
                <div className="mt-8">
                    <h2 className="text-xl font-semibold mb-4">History</h2>
                    <CalendarCard
                        completedDays={completedDays}
                        partialDays={partialDays}
                        onDateClick={(date) => setSelectedDate(date)}
                    />
                    <p className="text-sm text-muted-foreground mt-2 text-center">
                        * Click on a date to edit past activity
                    </p>
                </div>

            </div>
            <CreateHabitModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
            <HabitCompletionModal
                isOpen={isCompletionModalOpen}
                onClose={() => setIsCompletionModalOpen(false)}
                habit={selectedHabitForCompletion}
                onComplete={(id, answers) => toggleHabit(id, 'pending', undefined, answers)}
            />
            <EditDailyHabitsModal
                isOpen={!!selectedDate}
                onClose={() => setSelectedDate(null)}
                date={selectedDate}
                habits={habits}
                logs={logs}
                onToggleHabit={toggleHabit}
            />
            <EditHabitModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                habit={selectedHabitForEdit}
            />
        </div>
    );
};

export default Habits;
