
import { useState } from "react";
import { Plus, Trash2, Wallet, TrendingUp, TrendingDown, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { useFinance, Transaction } from "@/hooks/useFinance";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function Expenses() {
    const { transactions, categories, isLoading, addTransaction, deleteTransaction, seedCategories, addCategory } = useFinance();
    const { user } = useAuth();
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [type, setType] = useState<"expense" | "income">("expense");
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    if (isLoading) {
        return (
            <div className="container py-6 space-y-6">
                <div className="h-10 w-48 bg-muted rounded animate-pulse" />
                <div className="grid gap-4 md:grid-cols-3">
                    {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 w-full" />)}
                </div>
                <Skeleton className="h-96 w-full" />
            </div>
        );
    }

    // Calculate Totals
    const totalIncome = transactions?.filter(t => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
    const totalExpense = transactions?.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
    const balance = totalIncome - totalExpense;

    const handleAdd = () => {
        if (!user || !amount || !categoryId) return;
        addTransaction({
            user_id: user.id,
            amount: parseFloat(amount),
            description,
            category_id: categoryId,
            type,
            date
        });
        setIsAddOpen(false);
        setAmount("");
        setDescription("");
        setCategoryId("");
    };

    const handleSeed = () => {
        seedCategories();
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
                    <p className="text-muted-foreground mt-1">Track your income and expenses.</p>
                </div>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 shadow-lg hover:shadow-xl transition-all btn-primary">
                            <Plus className="w-4 h-4" /> Add Transaction
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Add New {type === 'income' ? 'Income' : 'Expense'}</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <Tabs value={type} onValueChange={(v) => setType(v as any)} className="w-full">
                                <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="expense">Expense</TabsTrigger>
                                    <TabsTrigger value="income">Income</TabsTrigger>
                                </TabsList>
                            </Tabs>

                            <div className="grid gap-2">
                                <Label>Amount</Label>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={e => setAmount(e.target.value)}
                                    className="text-lg font-medium"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label>Category</Label>
                                <Select value={categoryId} onValueChange={setCategoryId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories?.filter(c => c.type === type).map(c => (
                                            <SelectItem key={c.id} value={c.id}>
                                                <div className="flex items-center gap-2">
                                                    <span className={`w-3 h-3 rounded-full ${c.color || 'bg-gray-400'}`} />
                                                    {c.name}
                                                </div>
                                            </SelectItem>
                                        ))}
                                        {(!categories || categories.length === 0) && (
                                            <div className="p-2 text-center text-sm text-muted-foreground">
                                                No categories. <Button variant="link" size="sm" onClick={handleSeed}>Seed Defaults?</Button>
                                            </div>
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="grid gap-2">
                                <Label>Date</Label>
                                <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
                            </div>

                            <div className="grid gap-2">
                                <Label>Description (Optional)</Label>
                                <Input value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g. Lunch, Salary" />
                            </div>
                        </div>
                        <Button onClick={handleAdd} className="w-full">Save Transaction</Button>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Left Column: Stats & Overview */}
                <div className="xl:col-span-3 grid gap-4 md:grid-cols-3">
                    <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
                            <Wallet className="h-4 w-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${balance.toFixed(2)}</div>
                            <p className="text-xs text-muted-foreground">Available funds</p>
                        </CardContent>
                    </Card>
                    <Card className="shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Income</CardTitle>
                            <TrendingUp className="h-4 w-4 text-emerald-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-emerald-600">+${totalIncome.toFixed(2)}</div>
                            <p className="text-xs text-muted-foreground">Total earnings</p>
                        </CardContent>
                    </Card>
                    <Card className="shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Expenses</CardTitle>
                            <TrendingDown className="h-4 w-4 text-rose-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-rose-600">-${totalExpense.toFixed(2)}</div>
                            <p className="text-xs text-muted-foreground">Total spending</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Transactions List */}
                <div className="xl:col-span-3">
                    <Card className="shadow-sm border-none bg-transparent sm:bg-card sm:border">
                        <CardHeader className="px-0 sm:px-6">
                            <CardTitle>Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent className="px-0 sm:px-6">
                            <div className="space-y-3">
                                {(!transactions || transactions.length === 0) ? (
                                    <div className="text-center py-12 text-muted-foreground bg-card rounded-xl border border-dashed">
                                        <div className="mb-2 text-2xl">💸</div>
                                        <p>No transactions yet. Add one to get started!</p>
                                    </div>
                                ) : (
                                    transactions.map((t) => (
                                        <div key={t.id} className="flex items-center justify-between p-4 border rounded-xl bg-card hover:bg-accent/50 transition-colors group shadow-sm">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-2.5 rounded-full ${t.categories?.color || 'bg-gray-100'} bg-opacity-20`}>
                                                    <div className={`w-4 h-4 rounded-full ${t.categories?.color || 'bg-gray-400'}`} />
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-sm sm:text-base">{t.description || t.categories?.name || 'Unknown'}</p>
                                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                        <CalendarIcon className="w-3 h-3" />
                                                        {format(new Date(t.date), 'MMM d, yyyy')} • {t.categories?.name}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className={`font-bold tabular-nums ${t.type === 'income' ? 'text-emerald-600' : 'text-foreground'}`}>
                                                    {t.type === 'income' ? '+' : '-'}${t.amount}
                                                </span>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive h-8 w-8"
                                                    onClick={() => deleteTransaction(t.id)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
