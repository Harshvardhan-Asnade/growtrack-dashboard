import { Dumbbell, BookOpen, Code, Linkedin, GraduationCap, Droplets } from 'lucide-react';

export type HabitStatus = 'done' | 'missed' | 'pending';

export interface Habit {
  id: string;
  name: string;
  icon: string;
  status: HabitStatus;
  streak: number;
  bestStreak: number;
  metrics?: {
    label: string;
    value: string;
  };
}

export interface DayData {
  date: Date;
  habits: Habit[];
  score: number;
}

// Icon mapping for habits
export const habitIcons: Record<string, any> = {
  running: '🏃',
  gym: '🏋️',
  bath: '🚿',
  college: '🎓',
  dsa: '📘',
  leetcode: '💻',
  linkedin: '💼',
};

// Generate realistic dummy data
export const generateHabits = (date: Date): Habit[] => {
  const dayOfWeek = date.getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  
  return [
    {
      id: 'running',
      name: 'Morning Run',
      icon: '🏃',
      status: Math.random() > 0.3 ? 'done' : 'missed',
      streak: 12,
      bestStreak: 21,
      metrics: { label: 'Distance', value: '5.2 km' },
    },
    {
      id: 'gym',
      name: 'Gym',
      icon: '🏋️',
      status: Math.random() > 0.25 ? 'done' : 'missed',
      streak: 8,
      bestStreak: 15,
      metrics: { label: 'Duration', value: '45 min' },
    },
    {
      id: 'bath',
      name: 'Bath',
      icon: '🚿',
      status: 'done',
      streak: 45,
      bestStreak: 45,
    },
    {
      id: 'college',
      name: 'College',
      icon: '🎓',
      status: isWeekend ? 'pending' : (Math.random() > 0.1 ? 'done' : 'missed'),
      streak: 18,
      bestStreak: 30,
      metrics: { label: 'Classes', value: '4 attended' },
    },
    {
      id: 'dsa',
      name: 'DSA Study',
      icon: '📘',
      status: Math.random() > 0.35 ? 'done' : 'missed',
      streak: 15,
      bestStreak: 28,
      metrics: { label: 'Problems', value: '3 solved' },
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      icon: '💻',
      status: Math.random() > 0.4 ? 'done' : 'missed',
      streak: 22,
      bestStreak: 35,
      metrics: { label: 'Problems', value: '2 solved' },
    },
    {
      id: 'linkedin',
      name: 'LinkedIn Post',
      icon: '💼',
      status: Math.random() > 0.5 ? 'done' : 'missed',
      streak: 5,
      bestStreak: 14,
      metrics: { label: 'Engagement', value: '120 views' },
    },
  ];
};

// Fixed data for today to ensure consistent display
export const todayHabits: Habit[] = [
  {
    id: 'running',
    name: 'Morning Run',
    icon: '🏃',
    status: 'done',
    streak: 12,
    bestStreak: 21,
    metrics: { label: 'Distance', value: '5.2 km' },
  },
  {
    id: 'gym',
    name: 'Gym',
    icon: '🏋️',
    status: 'done',
    streak: 8,
    bestStreak: 15,
    metrics: { label: 'Duration', value: '45 min' },
  },
  {
    id: 'bath',
    name: 'Bath',
    icon: '🚿',
    status: 'done',
    streak: 45,
    bestStreak: 45,
  },
  {
    id: 'college',
    name: 'College',
    icon: '🎓',
    status: 'done',
    streak: 18,
    bestStreak: 30,
    metrics: { label: 'Classes', value: '4 attended' },
  },
  {
    id: 'dsa',
    name: 'DSA Study',
    icon: '📘',
    status: 'done',
    streak: 15,
    bestStreak: 28,
    metrics: { label: 'Problems', value: '3 solved' },
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    icon: '💻',
    status: 'missed',
    streak: 0,
    bestStreak: 35,
    metrics: { label: 'Problems', value: '0 solved' },
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Post',
    icon: '💼',
    status: 'pending',
    streak: 5,
    bestStreak: 14,
    metrics: { label: 'Engagement', value: '—' },
  },
];

export const calculateScore = (habits: Habit[]): number => {
  const completed = habits.filter(h => h.status === 'done').length;
  const total = habits.filter(h => h.status !== 'pending').length;
  return total > 0 ? Math.round((completed / total) * 100) : 0;
};

export const calculateDisciplineLevel = (avgScore: number): number => {
  if (avgScore >= 95) return 5;
  if (avgScore >= 85) return 4;
  if (avgScore >= 70) return 3;
  if (avgScore >= 50) return 2;
  return 1;
};

// Generate weekly data
export const generateWeeklyData = (): DayData[] => {
  const data: DayData[] = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const habits = i === 0 ? todayHabits : generateHabits(date);
    data.push({
      date,
      habits,
      score: calculateScore(habits),
    });
  }
  
  return data;
};

// Generate monthly data
export const generateMonthlyData = (): { date: Date; score: number }[] => {
  const data: { date: Date; score: number }[] = [];
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(today.getFullYear(), today.getMonth(), i);
    if (date <= today) {
      data.push({
        date,
        score: Math.floor(Math.random() * 40) + 60, // 60-100 range for realistic data
      });
    }
  }
  
  // Set today's score based on actual habits
  if (data.length > 0) {
    data[data.length - 1].score = calculateScore(todayHabits);
  }
  
  return data;
};
