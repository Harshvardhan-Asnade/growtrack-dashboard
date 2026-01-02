import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Loader2 } from 'lucide-react';
import { useHabits } from '@/hooks/useHabits';

interface CreateHabitModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CreateHabitModal = ({ isOpen, onClose }: CreateHabitModalProps) => {
    const [name, setName] = useState('');
    const [icon, setIcon] = useState('🎯');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { createHabit } = useHabits();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        setIsSubmitting(true);
        try {
            await createHabit(name, icon);
            setName('');
            setIcon('🎯');
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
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
