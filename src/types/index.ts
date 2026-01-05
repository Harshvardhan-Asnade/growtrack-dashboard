export interface Profile {
    id: string;
    username: string | null;
    full_name: string | null;
    avatar_url: string | null;
    updated_at: string | null;
}

export interface Question {
    id: string;
    label: string;
    type: 'text' | 'number';
}

export interface HabitLog {
    id: string;
    created_at: string;
    habit_id: string;
    user_id: string;
    date: string;
    status: 'done' | 'missed' | 'pending';
    answers?: Record<string, string | number>;
}

export interface Habit {
    id: string;
    user_id: string;
    name: string;
    icon: string;
    created_at: string;
    questions_enabled: boolean;
    questions: Question[];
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
    questions_enabled?: boolean;
    questions?: Question[];
}
