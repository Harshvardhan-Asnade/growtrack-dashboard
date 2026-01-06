
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { format } from 'date-fns';
import { AppHabit, HabitLog } from '@/types';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface EditDailyHabitsModalProps {
    isOpen: boolean;
    onClose: () => void;
    date: Date | null;
    habits: AppHabit[];
    logs: HabitLog[];
    onToggleHabit: (id: string, currentStatus: any, dateStr: string) => void;
}

const EditDailyHabitsModal = ({ isOpen, onClose, date, habits, logs, onToggleHabit }: EditDailyHabitsModalProps) => {
    if (!date) return null;

    const dateStr = format(date, 'yyyy-MM-dd');

    const getHabitStatusForDate = (habitId: string) => {
        const log = logs.find(l => l.habit_id === habitId && l.date === dateStr);
        return log?.status || 'pending';
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-card border-border">
                <DialogHeader>
                    <DialogTitle>Edit Activity for {format(date, 'MMMM d, yyyy')}</DialogTitle>
                    <DialogDescription>
                        Update your habit logs for this day.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-3 mt-4">
                    {habits.map((habit) => {
                        const status = getHabitStatusForDate(habit.id);
                        const isDone = status === 'done';

                        return (
                            <motion.div
                                key={habit.id}
                                className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${isDone
                                        ? 'bg-success/10 border-success/20'
                                        : 'bg-secondary/30 border-transparent hover:bg-secondary/50'
                                    }`}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="text-2xl">{habit.icon}</div>
                                    <span className={`font-medium ${isDone ? 'text-success-foreground' : 'text-foreground'}`}>
                                        {habit.name}
                                    </span>
                                </div>

                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className={`h-8 w-8 p-0 rounded-full ${isDone
                                            ? 'bg-success text-success-foreground hover:bg-success/90'
                                            : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                                        }`}
                                    onClick={() => onToggleHabit(habit.id, status, dateStr)}
                                >
                                    {isDone ? <Check className="w-4 h-4" /> : <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30" />}
                                </Button>
                            </motion.div>
                        );
                    })}

                    {habits.length === 0 && (
                        <p className="text-center text-muted-foreground py-4">No habits found.</p>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default EditDailyHabitsModal;
