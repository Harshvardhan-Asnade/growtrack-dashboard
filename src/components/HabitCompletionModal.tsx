import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Loader2 } from 'lucide-react';
import { AppHabit, Question } from '@/types';
import { Button } from './ui/button';
import { Label } from './ui/label';

interface HabitCompletionModalProps {
    isOpen: boolean;
    onClose: () => void;
    habit: AppHabit | null;
    onComplete: (id: string, answers: Record<string, string | number>) => void;
}

const HabitCompletionModal = ({ isOpen, onClose, habit, onComplete }: HabitCompletionModalProps) => {
    const [answers, setAnswers] = useState<Record<string, string | number>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!habit) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate a small delay for better UX or actual async call via prop
        await new Promise(r => setTimeout(r, 500));

        onComplete(habit.id, answers);
        setAnswers({});
        setIsSubmitting(false);
        onClose();
    };

    const handleAnswerChange = (qId: string, value: string | number) => {
        setAnswers(prev => ({ ...prev, [qId]: value }));
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="w-full max-w-md bg-card border border-border/50 shadow-lg rounded-2xl overflow-hidden"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-border/50">
                            <h2 className="text-lg font-semibold flex items-center gap-2">
                                <span className="text-2xl">{habit.icon}</span>
                                {habit.name}
                            </h2>
                            <button
                                onClick={onClose}
                                className="text-muted-foreground hover:text-foreground transition-colors p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-4 space-y-4">
                            <div className="space-y-4">
                                {(habit.questions || []).map((q: Question) => (
                                    <div key={q.id} className="space-y-2">
                                        <Label className="text-sm font-medium">{q.label}</Label>
                                        {q.type === 'number' ? (
                                            <input
                                                type="number"
                                                required
                                                placeholder="0"
                                                className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                                value={answers[q.id] || ''}
                                                onChange={(e) => handleAnswerChange(q.id, Number(e.target.value))}
                                            />
                                        ) : (
                                            <input
                                                type="text"
                                                required
                                                placeholder="Type your answer..."
                                                className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                                value={answers[q.id] || ''}
                                                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Check className="w-4 h-4" />
                                            Complete Habit
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default HabitCompletionModal;
