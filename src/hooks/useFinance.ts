
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import { Database } from "@/types/database.types";

export type Transaction = Database['public']['Tables']['transactions']['Row'] & {
    categories: Database['public']['Tables']['categories']['Row'] | null;
};
export type Category = Database['public']['Tables']['categories']['Row'];

// --- Goals ---
export type Goal = Database['public']['Tables']['goals']['Row'];

export const useFinance = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    // --- Goals ---

    const { data: goals, isLoading: isLoadingGoals } = useQuery({
        queryKey: ["goals", user?.id],
        queryFn: async () => {
            if (!user) return [];
            const { data, error } = await supabase
                .from("goals")
                .select("*")
                .order("deadline", { ascending: true });

            if (error) throw error;
            return data as Goal[];
        },
        enabled: !!user,
    });

    const addGoalMutation = useMutation({
        mutationFn: async (newGoal: Database['public']['Tables']['goals']['Insert']) => {
            const { error } = await supabase.from("goals").insert(newGoal);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["goals"] });
            toast({ title: "Goal created" });
        },
        onError: (error) => {
            toast({ variant: "destructive", title: "Error", description: error.message });
        },
    });

    const updateGoalMutation = useMutation({
        mutationFn: async ({ id, updates }: { id: string; updates: Database['public']['Tables']['goals']['Update'] }) => {
            const { error } = await supabase.from("goals").update(updates).eq("id", id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["goals"] });
        },
        onError: (error) => {
            toast({ variant: "destructive", title: "Error", description: error.message });
        },
    });

    const deleteGoalMutation = useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase.from("goals").delete().eq("id", id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["goals"] });
            toast({ title: "Goal deleted" });
        },
        onError: (error) => {
            toast({ variant: "destructive", title: "Error", description: error.message });
        },
    });

    // --- Transactions ---

    const { data: transactions, isLoading: isLoadingTransactions } = useQuery({
        queryKey: ["transactions", user?.id],
        queryFn: async () => {
            if (!user) return [];
            const { data, error } = await supabase
                .from("transactions")
                .select("*, categories(*)")
                .order("date", { ascending: false })
                .order("created_at", { ascending: false });

            if (error) throw error;
            return data as Transaction[];
        },
        enabled: !!user,
    });

    const addTransactionMutation = useMutation({
        mutationFn: async (newTransaction: Database['public']['Tables']['transactions']['Insert']) => {
            const { error } = await supabase.from("transactions").insert(newTransaction);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
            toast({ title: "Transaction added" });
        },
        onError: (error) => {
            toast({ variant: "destructive", title: "Error", description: error.message });
        },
    });

    const deleteTransactionMutation = useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase.from("transactions").delete().eq("id", id);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
            toast({ title: "Transaction deleted" });
        },
        onError: (error) => {
            toast({ variant: "destructive", title: "Error", description: error.message });
        },
    });

    // --- Categories ---

    const { data: categories, isLoading: isLoadingCategories } = useQuery({
        queryKey: ["categories", user?.id],
        queryFn: async () => {
            if (!user) return [];
            const { data, error } = await supabase
                .from("categories")
                .select("*")
                .order("name");

            if (error) throw error;
            return data as Category[];
        },
        enabled: !!user,
    });

    const addCategoryMutation = useMutation({
        mutationFn: async (newCategory: Database['public']['Tables']['categories']['Insert']) => {
            const { error } = await supabase.from("categories").insert(newCategory);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["categories"] });
            toast({ title: "Category added" });
        },
        onError: (error) => {
            toast({ variant: "destructive", title: "Error", description: error.message });
        },
    });

    // Seed default categories if none exist
    const seedCategoriesMutation = useMutation({
        mutationFn: async () => {
            if (!user) return;
            const defaultCategories = [
                { user_id: user.id, name: 'Food', type: 'expense', color: 'bg-orange-500', icon: 'pizza' },
                { user_id: user.id, name: 'Transport', type: 'expense', color: 'bg-blue-500', icon: 'car' },
                { user_id: user.id, name: 'Salary', type: 'income', color: 'bg-green-500', icon: 'wallet' },
                { user_id: user.id, name: 'Entertainment', type: 'expense', color: 'bg-purple-500', icon: 'tv' },
            ];
            const { error } = await supabase.from("categories").insert(defaultCategories);
            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["categories"] });
        },
    });

    return {
        transactions,
        categories,
        goals,
        isLoading: isLoadingTransactions || isLoadingCategories || isLoadingGoals,
        addTransaction: addTransactionMutation.mutate,
        deleteTransaction: deleteTransactionMutation.mutate,
        addCategory: addCategoryMutation.mutate,
        seedCategories: seedCategoriesMutation.mutate,
        addGoal: addGoalMutation.mutate,
        updateGoal: updateGoalMutation.mutate,
        deleteGoal: deleteGoalMutation.mutate,
    };
};
