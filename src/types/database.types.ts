export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export type Database = {
    public: {
        Tables: {
            budgets: {
                Row: {
                    amount: number
                    category_id: string | null
                    created_at: string | null
                    id: string
                    period: string | null
                    user_id: string
                }
                Insert: {
                    amount: number
                    category_id?: string | null
                    created_at?: string | null
                    id?: string
                    period?: string | null
                    user_id: string
                }
                Update: {
                    amount?: number
                    category_id?: string | null
                    created_at?: string | null
                    id?: string
                    period?: string | null
                    user_id?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "budgets_category_id_fkey"
                        columns: ["category_id"]
                        isOneToOne: false
                        referencedRelation: "categories"
                        referencedColumns: ["id"]
                    },
                ]
            }
            categories: {
                Row: {
                    color: string
                    created_at: string | null
                    icon: string | null
                    id: string
                    name: string
                    type: string
                    user_id: string
                }
                Insert: {
                    color: string
                    created_at?: string | null
                    icon?: string | null
                    id?: string
                    name: string
                    type: string
                    user_id: string
                }
                Update: {
                    color?: string
                    created_at?: string | null
                    icon?: string | null
                    id?: string
                    name?: string
                    type?: string
                    user_id?: string
                }
                Relationships: []
            }
            goals: {
                Row: {
                    created_at: string | null
                    current_amount: number
                    deadline: string | null
                    id: string
                    name: string
                    target_amount: number
                    user_id: string
                }
                Insert: {
                    created_at?: string | null
                    current_amount?: number
                    deadline?: string | null
                    id?: string
                    name: string
                    target_amount: number
                    user_id: string
                }
                Update: {
                    created_at?: string | null
                    current_amount?: number
                    deadline?: string | null
                    id?: string
                    name?: string
                    target_amount?: number
                    user_id?: string
                }
                Relationships: []
            }
            habit_logs: {
                Row: {
                    created_at: string | null
                    date: string | null
                    habit_id: string | null
                    id: string
                    metric_label: string | null
                    metric_value: string | null
                    status: string | null
                    user_id: string | null
                }
                Insert: {
                    created_at?: string | null
                    date?: string | null
                    habit_id?: string | null
                    id?: string
                    metric_label?: string | null
                    metric_value?: string | null
                    status?: string | null
                    user_id?: string | null
                }
                Update: {
                    created_at?: string | null
                    date?: string | null
                    habit_id?: string | null
                    id?: string
                    metric_label?: string | null
                    metric_value?: string | null
                    status?: string | null
                    user_id?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "habit_logs_habit_id_fkey"
                        columns: ["habit_id"]
                        isOneToOne: false
                        referencedRelation: "habits"
                        referencedColumns: ["id"]
                    },
                ]
            }
            habits: {
                Row: {
                    created_at: string | null
                    icon: string | null
                    id: string
                    name: string | null
                    user_id: string | null
                }
                Insert: {
                    created_at?: string | null
                    icon?: string | null
                    id?: string
                    name?: string | null
                    user_id?: string | null
                }
                Update: {
                    created_at?: string | null
                    icon?: string | null
                    id?: string
                    name?: string | null
                    user_id?: string | null
                }
                Relationships: []
            }
            profiles: {
                Row: {
                    avatar_url: string | null
                    full_name: string | null
                    id: string
                    updated_at: string | null
                    username: string | null
                }
                Insert: {
                    avatar_url?: string | null
                    full_name?: string | null
                    id: string
                    updated_at?: string | null
                    username?: string | null
                }
                Update: {
                    avatar_url?: string | null
                    full_name?: string | null
                    id?: string
                    updated_at?: string | null
                    username?: string | null
                }
                Relationships: []
            }
            transactions: {
                Row: {
                    amount: number
                    category_id: string | null
                    created_at: string | null
                    date: string
                    description: string | null
                    id: string
                    type: string
                    user_id: string
                }
                Insert: {
                    amount: number
                    category_id?: string | null
                    created_at?: string | null
                    date?: string
                    description?: string | null
                    id?: string
                    type: string
                    user_id: string
                }
                Update: {
                    amount?: number
                    category_id?: string | null
                    created_at?: string | null
                    date?: string
                    description?: string | null
                    id?: string
                    type: string
                    user_id: string
                }
                Relationships: [
                    {
                        foreignKeyName: "transactions_category_id_fkey"
                        columns: ["category_id"]
                        isOneToOne: false
                        referencedRelation: "categories"
                        referencedColumns: ["id"]
                    },
                ]
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}
