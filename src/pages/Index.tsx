import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { todayHabits, calculateScore, calculateDisciplineLevel, generateWeeklyData, generateMonthlyData, Habit } from '@/lib/habitData';
import ProgressOrb from '@/components/ProgressOrb';
import HabitIcon from '@/components/HabitIcon';
import HabitCard from '@/components/HabitCard';
import StreakRow from '@/components/StreakRow';
import WeeklyView from '@/components/WeeklyView';
import MonthlyView from '@/components/MonthlyView';
import DateSelector from '@/components/DateSelector';
import { Zap } from 'lucide-react';

type ViewTab = 'today' | 'weekly' | 'monthly';

const Index = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [activeTab, setActiveTab] = useState<ViewTab>('today');

  const habits = todayHabits;
  const score = calculateScore(habits);
  const completed = habits.filter(h => h.status === 'done').length;
  const total = habits.filter(h => h.status !== 'pending').length;
  const isPerfect = score === 100;
  const disciplineLevel = calculateDisciplineLevel(82); // Average score for demo

  const weeklyData = useMemo(() => generateWeeklyData(), []);
  const monthlyData = useMemo(() => generateMonthlyData(), []);

  const handleHabitClick = (habit: Habit) => {
    if (selectedHabit?.id === habit.id) {
      setSelectedHabit(null);
    } else {
      setSelectedHabit(habit);
    }
  };

  const tabs: { id: ViewTab; label: string }[] = [
    { id: 'today', label: 'Today' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto px-4 py-6 pb-20">
        {/* Header */}
        <motion.header 
          className="flex items-center justify-between mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-xl font-bold text-gradient">GrowTrack</h1>
            <p className="text-xs text-muted-foreground">Build discipline daily</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 glass-card">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Lv. {disciplineLevel}</span>
          </div>
        </motion.header>

        {/* Tab Navigation */}
        <motion.div 
          className="flex items-center justify-center gap-6 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedHabit(null);
              }}
              className={`relative px-1 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id 
                  ? 'tab-active' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'today' && (
            <motion.div
              key="today"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Date Selector */}
              <div className="mb-6">
                <DateSelector date={selectedDate} onDateChange={setSelectedDate} />
              </div>

              {/* Progress Orb */}
              <div className="flex justify-center mb-8">
                <ProgressOrb 
                  score={score} 
                  completed={completed} 
                  total={total} 
                  isPerfect={isPerfect}
                />
              </div>

              {/* Habit Icons Grid */}
              <motion.div 
                className="flex justify-center gap-2 mb-6 flex-wrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {habits.map((habit) => (
                  <HabitIcon
                    key={habit.id}
                    habit={habit}
                    isSelected={selectedHabit?.id === habit.id}
                    onClick={() => handleHabitClick(habit)}
                  />
                ))}
              </motion.div>

              {/* Expandable Habit Card */}
              <AnimatePresence>
                {selectedHabit && (
                  <HabitCard 
                    habit={selectedHabit} 
                    onClose={() => setSelectedHabit(null)} 
                  />
                )}
              </AnimatePresence>

              {/* Streak Row */}
              <div className="mt-6">
                <StreakRow habits={habits} />
              </div>
            </motion.div>
          )}

          {activeTab === 'weekly' && (
            <motion.div
              key="weekly"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <WeeklyView data={weeklyData} />
            </motion.div>
          )}

          {activeTab === 'monthly' && (
            <motion.div
              key="monthly"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <MonthlyView data={monthlyData} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
