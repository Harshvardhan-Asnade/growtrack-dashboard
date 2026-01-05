export interface Profile {
    id: string;
    username: string | null;
    full_name: string | null;
    avatar_url: string | null;
    updated_at: string | null;
}

export interface HabitLog {
    id: string;
    created_at: string;
    habit_id: string;
    user_id: string;
    date: string;
    status: 'done' | 'missed' | 'pending';
}

export interface Habit {
    id: string;
    user_id: string;
    name: string;
    icon: string;
    created_at: string;
}

export type HabitStatus = 'done' | 'pending' | 'missed';

export interface AppHabit {
    id: string;
    name: string;
    icon: string;
    status: HabitStatus;
    streak: number;
    bestStreak?: number;
    metrics?: { label: string; value: string };
}
