import { motion } from 'framer-motion';
import { Plus, Sparkles, TrendingUp } from 'lucide-react';
import { useHabits } from '@/hooks/useHabits';
import { toast } from 'sonner';

interface SuggestedHabit {
  id: string;
  name: string;
  icon: string;
  tag: string;
}

const suggestions: SuggestedHabit[] = [
  { id: '1', name: 'Drink Water', icon: '💧', tag: 'Health' },
  { id: '2', name: 'Read 10 pages', icon: '📚', tag: 'Mind' },
  { id: '3', name: 'Meditate', icon: '🧘', tag: 'Calm' },
];

const CommunityCard = () => {
  const { createHabit, habits } = useHabits();

  const handleAdd = (h: SuggestedHabit) => {
    // Prevent duplicates? logic could be here, but for now just allow add.
    // Ideally check if habit with same name exists.
    const exists = habits.some(existing => existing.name === h.name);
    if (exists) {
      toast.error("You already have this habit!");
      return;
    }
    createHabit(h.name, h.icon);
    toast.success(`Added ${h.name}`);
  };

  return (
    <motion.div
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <div className="section-header">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="section-title">Suggested Habits</h3>
        </div>
      </div>

      <div className="space-y-2">
        {suggestions.map((habit, index) => (
          <motion.div
            key={habit.id}
            className="flex items-center gap-3 p-2.5 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            onClick={() => handleAdd(habit)}
          >
            <span className="text-xl">{habit.icon}</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{habit.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xs text-muted-foreground">{habit.tag}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 rounded-full">
              <Plus className="w-3 h-3 text-primary" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CommunityCard;
