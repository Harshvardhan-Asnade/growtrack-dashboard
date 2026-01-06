import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { AppHabit, Question } from '@/types';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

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
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-card border-border z-[200]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <span className="text-2xl">{habit.icon}</span>
                        {habit.name}
                    </DialogTitle>
                    <DialogDescription>
                        Complete the follow-up questions to track your progress.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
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
            </DialogContent>
        </Dialog>
    );
};

export default HabitCompletionModal;
