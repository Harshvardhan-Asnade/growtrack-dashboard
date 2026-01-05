import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { calculateScore } from '@/lib/habitData';
import { AppHabit, HabitLog, HabitStatus } from '@/types';
import { useHabits } from '@/hooks/useHabits';
import GreetingCard from '@/components/GreetingCard';
import TodayTodos from '@/components/TodayTodos';
import AnalyticsCard from '@/components/AnalyticsCard';
import StreakCard from '@/components/StreakCard';
import QuoteCard from '@/components/QuoteCard';
import LevelCard from '@/components/LevelCard';
import CommunityCard from '@/components/CommunityCard';
import WrappedCard from '@/components/WrappedCard';
import MobileAppCard from '@/components/MobileAppCard';
import EventsCard from '@/components/EventsCard';
import IntegrationsCard from '@/components/IntegrationsCard';
import WeatherMoodCard from '@/components/WeatherMoodCard';
import AchievementsCard from '@/components/AchievementsCard';
import { startOfWeek, endOfWeek, eachDayOfInterval, format, startOfMonth } from 'date-fns';


import CreateHabitModal from '@/components/CreateHabitModal';
import EditHabitModal from '@/components/EditHabitModal';
import HabitCompletionModal from '@/components/HabitCompletionModal';

const Index = () => {
  const { habits, logs, toggleHabit, seedHabits, isLoading, hasHabits, deleteHabit } = useHabits();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedHabitForEdit, setSelectedHabitForEdit] = useState<AppHabit | null>(null);

  const [isCompletionModalOpen, setIsCompletionModalOpen] = useState(false);
  const [selectedHabitForCompletion, setSelectedHabitForCompletion] = useState<AppHabit | null>(null);

  const handleEditHabit = (habit: AppHabit) => {
    setSelectedHabitForEdit(habit);
    setIsEditModalOpen(true);
  };

  const score = calculateScore(habits);
  const bestStreak = habits.length > 0 ? Math.max(...habits.map(h => h.bestStreak)) : 0;



  const handleToggle = (id: string, currentStatus: HabitStatus) => {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    if (habit.questions_enabled && currentStatus !== 'done') {
      setSelectedHabitForCompletion(habit);
      setIsCompletionModalOpen(true);
    } else {
      toggleHabit(id, currentStatus);
    }
  };

  const handleCompletionSubmit = (id: string, answers: Record<string, string | number>) => {
    toggleHabit(id, 'pending', answers); // toggleHabit will flip 'pending' to 'done'
  };

  // --- Analytics Calculations ---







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
            }} onDelete={deleteHabit} onEdit={handleEditHabit} />
          ) : (
            <button onClick={() => seedHabits()} className="w-full btn-primary py-3">
              Start Tracking Habits
            </button>
          )}
          <AnalyticsCard score={score} streak={bestStreak} />
          <AchievementsCard />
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
            <AnalyticsCard score={score} streak={bestStreak} />
            <LevelCard stats={levelStats} />
          </div>

          <div className="col-span-3">
            {hasHabits ? (
              <TodayTodos habits={habits} onToggle={(id) => {
                const habit = habits.find(h => h.id === id);
                if (habit) handleToggle(id, habit.status);
              }} onDelete={deleteHabit} onEdit={handleEditHabit} />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 border rounded-xl bg-card text-card-foreground shadow-sm h-full">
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
            <StreakCard habits={habits} />
          </div>

          <div className="col-span-3 space-y-3">
            <WeatherMoodCard />
            <IntegrationsCard />
          </div>

          {/* Row 2: Achievements & Goals */}
          <div className="col-span-6">
            <AchievementsCard />
          </div>

          <div className="col-span-6">
            <WrappedCard />
          </div>

          {/* Row 3: Secondary Features */}
          <div className="col-span-4">
            <EventsCard />
          </div>

          <div className="col-span-4">
            <CommunityCard />
          </div>

          <div className="col-span-4">
            <MobileAppCard />
          </div>

          {/* Row 4: Inspirational Footer */}
          <div className="col-span-12">
            <QuoteCard />
          </div>
        </div>
      </div>
      <CreateHabitModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
      <EditHabitModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        habit={selectedHabitForEdit}
      />
      <HabitCompletionModal
        isOpen={isCompletionModalOpen}
        onClose={() => setIsCompletionModalOpen(false)}
        habit={selectedHabitForCompletion}
        onComplete={handleCompletionSubmit}
      />
    </div>
  );
};

export default Index;
