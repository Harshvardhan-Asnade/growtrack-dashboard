import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Loader2, Settings2, Trash2 } from 'lucide-react';
import { useHabits } from '@/hooks/useHabits';
import { Question } from '@/types';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

interface CreateHabitModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CreateHabitModal = ({ isOpen, onClose }: CreateHabitModalProps) => {
    const [name, setName] = useState('');
    const [icon, setIcon] = useState('🎯');
    const [questionsEnabled, setQuestionsEnabled] = useState(false);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { createHabit } = useHabits();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        setIsSubmitting(true);
        try {
            await createHabit(name, icon, questionsEnabled, questions);
            setName('');
            setIcon('🎯');
            setQuestionsEnabled(false);
            setQuestions([]);
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const addQuestion = () => {
        setQuestions([...questions, { id: crypto.randomUUID(), label: '', type: 'text' }]);
    };

    const updateQuestion = (id: string, field: keyof Question, value: string) => {
        setQuestions(questions.map(q => q.id === id ? { ...q, [field]: value } : q));
    };

    const removeQuestion = (id: string) => {
        setQuestions(questions.filter(q => q.id !== id));
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="w-full max-w-md bg-card border border-border/50 shadow-lg rounded-2xl overflow-hidden"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-border/50">
                            <h2 className="text-lg font-semibold flex items-center gap-2">
                                <div className="bg-primary/20 p-1.5 rounded-lg">
                                    <Plus className="w-4 h-4 text-primary" />
                                </div>
                                New Habit
                            </h2>
                            <button
                                onClick={onClose}
                                className="text-muted-foreground hover:text-foreground transition-colors p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-4 space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Habit Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Read 30 mins"
                                    className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                    autoFocus
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Icon (Emoji)</label>
                                <div className="grid grid-cols-6 gap-2">
                                    {['🎯', '🏃', '💧', '📚', '🧘', '💪', '🧠', '💼', '🎨', '💤'].map((emoji) => (
                                        <button
                                            key={emoji}
                                            type="button"
                                            onClick={() => setIcon(emoji)}
                                            className={`h-10 rounded-lg flex items-center justify-center text-xl transition-all ${icon === emoji
                                                ? 'bg-primary/20 border-2 border-primary'
                                                : 'bg-secondary/30 hover:bg-secondary border border-transparent'
                                                }`}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                    <input
                                        type="text"
                                        value={icon}
                                        onChange={(e) => setIcon(e.target.value)}
                                        className="w-12 text-center bg-secondary/50 border border-border rounded-lg py-1 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        maxLength={2}
                                    />
                                    <span className="text-xs text-muted-foreground">Or type your own</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between py-2">
                                <Label htmlFor="questions-mode" className="flex flex-col gap-1">
                                    <span className="font-medium">Enable Metrics / Questions</span>
                                    <span className="text-xs text-muted-foreground">Ask questions when completing this habit</span>
                                </Label>
                                <Switch
                                    id="questions-mode"
                                    checked={questionsEnabled}
                                    onCheckedChange={setQuestionsEnabled}
                                />
                            </div>

                            {questionsEnabled && (
                                <div className="space-y-3 bg-secondary/20 p-3 rounded-xl">
                                    {questions.map((q, idx) => (
                                        <div key={q.id} className="flex gap-2 items-start">
                                            <div className="flex-1 space-y-2">
                                                <input
                                                    placeholder="Question (e.g. Pages read?)"
                                                    value={q.label}
                                                    onChange={(e) => updateQuestion(q.id, 'label', e.target.value)}
                                                    className="w-full bg-background border border-border rounded-lg px-3 py-1.5 text-sm"
                                                />
                                                <select
                                                    value={q.type}
                                                    onChange={(e) => updateQuestion(q.id, 'type', e.target.value as 'text' | 'number')}
                                                    className="w-full bg-background border border-border rounded-lg px-3 py-1.5 text-sm"
                                                >
                                                    <option value="text">Text Answer</option>
                                                    <option value="number">Number Metric</option>
                                                </select>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeQuestion(q.id)}
                                                className="p-2 text-destructive hover:bg-destructive/10 rounded-lg"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addQuestion}
                                        className="w-full gap-2"
                                    >
                                        <Plus className="w-3 h-3" /> Add Question
                                    </Button>
                                </div>
                            )}

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={!name.trim() || isSubmitting}
                                    className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            Creating...
                                        </>
                                    ) : (
                                        'Create Habit'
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

export default CreateHabitModal;
