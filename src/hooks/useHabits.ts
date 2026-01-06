
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { AppHabit, HabitLog, HabitStatus, Question } from "@/types";
import { todayHabits } from "@/lib/habitData";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

export const useHabits = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    // Fetch habits and their logs for today
    const { data: { habits, logs } = { habits: [], logs: [] }, isLoading, error } = useQuery({
        queryKey: ["habits", user?.id],
        queryFn: async () => {
            if (!user) return { habits: [], logs: [] };

            // 1. Fetch all habits
            const { data: habitsData, error: habitsError } = await supabase
                .from("habits")
                .select("*")
                .order("created_at", { ascending: true });

            if (habitsError) throw habitsError;
            if (!habitsData || habitsData.length === 0) return { habits: [], logs: [] };

            // 2. Fetch logs for these habits
            // limiting to recent logs for streak calculation could be an optimization later
            const { data: logsData, error: logsError } = await supabase
                .from("habit_logs")
                .select("*")
                .eq("user_id", user.id);

            if (logsError) throw logsError;

            // 3. Transform to application Habit type
            const transformedHabits: AppHabit[] = habitsData.map((h: any) => {
                const habitLogs = logsData?.filter((l: HabitLog) => l.habit_id === h.id) || [];


                // Find today's log
                const today = new Date().toISOString().split("T")[0];
                const todayLog = habitLogs.find((l: HabitLog) => l.date === today);

                // Calculate Streak (Simplified for now: count consecutive days backwards from today/yesterday)
                let currentStreak = 0;
                // eslint-disable-next-line prefer-const
                let checkDate = new Date();
                // If not done today, start checking from yesterday?
                // Logic: if today is done, streak includes today. If today is pending, streak includes up to yesterday.
                // If today is missed/missed yesterday, streak is broken?
                // For simplicity, let's just count continuous 'done' status backwards.

                // Helper to formatting date as YYYY-MM-DD
                const fmt = (d: Date) => d.toISOString().split("T")[0];

                // Check if today is done
                let streakActive = true;
                let dayOffset = 0;

                // If today is done, it counts. If today is pending, we check yesterday. 
                // If today is missed, streak is 0? Or just broken? 
                // Let's assume standard streak rules: sequence of 'done'.

                // Basic naive calculation
                while (streakActive) {
                    const d = new Date();
                    d.setDate(d.getDate() - dayOffset);
                    const dateStr = fmt(d);
                    const log = habitLogs.find((l: HabitLog) => l.date === dateStr);

                    if (dayOffset === 0 && (!log || log.status !== 'done')) {
                        // If today is not done, we don't increment yet, but we check yesterday
                        // Exception: if today is explicitly 'missed', streak is 0.
                        if (log?.status === 'missed') {
                            currentStreak = 0;
                            streakActive = false;
                        }
                        // If pending log or no log, we don't break streak yet, we just don't count today
                    } else if (log && log.status === 'done') {
                        currentStreak++;
                    } else {
                        // For past days, if not done, streak breaks.
                        streakActive = false;
                    }
                    dayOffset++;
                    // Safety break
                    if (dayOffset > 365) break;
                }

                return {
                    id: h.id,
                    name: h.name,
                    icon: h.icon,
                    status: (todayLog?.status as HabitStatus) || 'pending',
                    streak: currentStreak,
                    bestStreak: currentStreak,
                    questions_enabled: h.questions_enabled,
                    questions: h.questions,
                    metrics: undefined
                };
            });

            return { habits: transformedHabits, logs: logsData || [] };
        },
        enabled: !!user,
    });

    // Toggle Habit Mutation
    const toggleHabitMutation = useMutation({
        mutationFn: async ({ id, currentStatus, date, answers }: { id: string; currentStatus: HabitStatus; date?: string; answers?: Record<string, string | number> }) => {
            if (!user) throw new Error("No user");

            const nextStatus = currentStatus === 'done' ? 'pending' : 'done';
            const logDate = date || new Date().toISOString().split("T")[0];

            // Upsert log
            const { error } = await supabase
                .from("habit_logs")
                .upsert(
                    {
                        user_id: user.id,
                        habit_id: id,
                        date: logDate,
                        status: nextStatus,
                        answers: answers || {}
                    },
                    { onConflict: "user_id,habit_id,date" }
                );

            if (error) throw error;
            return { id, nextStatus };
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["habits"] });
        },
        onError: (err) => {
            toast({
                variant: "destructive",
                title: "Failed to update habit",
                description: err.message
            });
        }
    });

    // Seed Default Habits Mutation
    const seedHabitsMutation = useMutation({
        mutationFn: async () => {
            if (!user) throw new Error("No user");

            // Use the static data from habitData.ts to seed
            const habitsToInsert = todayHabits.map(h => ({
                user_id: user.id,
                name: h.name,
                icon: h.icon
            }));

            const { error } = await supabase.from("habits").insert(habitsToInsert);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["habits"] });
            toast({
                title: "Habits initialized",
                description: "We've added some default habits for you to get started."
            });
        },
        onError: (err) => {
            toast({
                variant: "destructive",
                title: "Failed to seed habits",
                description: err.message
            });
        }
    });

    // Create Habit Mutation
    const createHabitMutation = useMutation({
        mutationFn: async ({ name, icon, questionsEnabled, questions }: { name: string; icon: string; questionsEnabled?: boolean; questions?: Question[] }) => {
            if (!user) throw new Error("No user");

            const { error } = await supabase
                .from("habits")
                .insert([{
                    user_id: user.id,
                    name,
                    icon,
                    questions_enabled: questionsEnabled,
                    questions: questions
                }]);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["habits"] });
            toast({
                title: "Habit created",
                description: "Your new habit is ready to track!"
            });
        },
        onError: (err) => {
            toast({
                variant: "destructive",
                title: "Failed to create habit",
                description: err.message
            });
        }
    });

    // Update Habit Mutation
    const updateHabitMutation = useMutation({
        mutationFn: async ({ id, name, icon, questionsEnabled, questions }: { id: string; name: string; icon: string; questionsEnabled?: boolean; questions?: Question[] }) => {
            if (!user) throw new Error("No user");

            const { error } = await supabase
                .from("habits")
                .update({
                    name,
                    icon,
                    questions_enabled: questionsEnabled,
                    questions: questions
                })
                .eq("id", id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["habits"] });
            toast({
                title: "Habit updated",
                description: "Your habit has been updated successfully."
            });
        },
        onError: (err) => {
            toast({
                variant: "destructive",
                title: "Failed to update habit",
                description: err.message
            });
        }
    });

    // Delete Habit Mutation
    const deleteHabitMutation = useMutation({
        mutationFn: async (id: string) => {
            if (!user) throw new Error("No user");

            // Delete logs first manually to be safe if cascade isn't set up
            const { error: logsError } = await supabase
                .from("habit_logs")
                .delete()
                .eq("habit_id", id);

            if (logsError) throw logsError;

            const { error } = await supabase
                .from("habits")
                .delete()
                .eq("id", id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["habits"] });
            toast({
                title: "Habit deleted",
                description: "The habit has been removed."
            });
        },
        onError: (err) => {
            toast({
                variant: "destructive",
                title: "Failed to delete habit",
                description: err.message
            });
        }
    });

    return {
        habits: habits || [],
        logs: logs || [],
        isLoading,
        error,
        toggleHabit: (id: string, currentStatus: HabitStatus, date?: string, answers?: Record<string, string | number>) => toggleHabitMutation.mutate({ id, currentStatus, date, answers }),
        seedHabits: () => seedHabitsMutation.mutate(),
        createHabit: (name: string, icon: string, questionsEnabled?: boolean, questions?: Question[]) => createHabitMutation.mutate({ name, icon, questionsEnabled, questions }),
        updateHabit: (id: string, name: string, icon: string, questionsEnabled?: boolean, questions?: Question[]) => updateHabitMutation.mutate({ id, name, icon, questionsEnabled, questions }),
        deleteHabit: (id: string) => deleteHabitMutation.mutate(id),
        hasHabits: habits && habits.length > 0
    };
};
