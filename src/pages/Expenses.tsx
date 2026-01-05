
import { useState } from "react";
import { Plus, Trash2, Wallet, TrendingUp, TrendingDown, Calendar as CalendarIcon } from "lucide-react";
import { format, differenceInDays } from "date-fns";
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

    const isEditable = (dateStr: string) => {
        const daysDiff = differenceInDays(new Date(), new Date(dateStr));
        return daysDiff <= 7;
    };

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
        <div className="container py-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>

                </div>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 shadow-lg hover:shadow-xl transition-all">
                            <Plus className="w-4 h-4" /> Add Transaction
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Add New {type === 'income' ? 'Income' : 'Expense'}</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <Tabs value={type} onValueChange={(v) => setType(v as "expense" | "income")} className="w-full">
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

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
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
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {(!transactions || transactions.length === 0) ? (
                            <div className="text-center py-10 text-muted-foreground">
                                <div className="mb-2">💸</div>
                                No transactions yet. Add one to get started!
                            </div>
                        ) : (
                            transactions.map((t) => {
                                const editable = isEditable(t.date);
                                return (
                                    <div key={t.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors group">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-full ${t.categories?.color || 'bg-gray-100'} bg-opacity-20`}>
                                                <div className={`w-4 h-4 rounded-full ${t.categories?.color || 'bg-gray-400'}`} />
                                            </div>
                                            <div>
                                                <p className="font-medium">{t.description || t.categories?.name || 'Unknown'}</p>
                                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                    <CalendarIcon className="w-3 h-3" />
                                                    {format(new Date(t.date), 'MMM d, yyyy')} • {t.categories?.name}
                                                    {!editable && <span className="text-xs text-muted-foreground italic ml-2">(Read-only)</span>}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className={`font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-foreground'}`}>
                                                {t.type === 'income' ? '+' : '-'}${t.amount}
                                            </span>
                                            {editable && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                                                    onClick={() => deleteTransaction(t.id)}
                                                    title="Delete transaction"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            )}
                                            {!editable && <div className="w-10" />} {/* Spacer to align amounts if button is missing */}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
