
import { useState } from "react";
import { Plus, Target, Calendar as CalendarIcon, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { useFinance, Goal } from "@/hooks/useFinance";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

export default function Goals() {
    const { goals, isLoading, addGoal, updateGoal, deleteGoal } = useFinance();
    const { user } = useAuth();
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [name, setName] = useState("");
    const [targetAmount, setTargetAmount] = useState("");
    const [currentAmount, setCurrentAmount] = useState("0");
    const [deadline, setDeadline] = useState("");

    if (isLoading) {
        return (
            <div className="container py-6 space-y-6">
                <div className="h-10 w-48 bg-muted rounded animate-pulse" />
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map(i => <Skeleton key={i} className="h-48 w-full" />)}
                </div>
            </div>
        );
    }

    const handleAdd = () => {
        if (!user || !name || !targetAmount) return;
        addGoal({
            user_id: user.id,
            name,
            target_amount: parseFloat(targetAmount),
            current_amount: parseFloat(currentAmount),
            deadline: deadline || null
        });
        setIsAddOpen(false);
        resetForm();
    };

    const resetForm = () => {
        setName("");
        setTargetAmount("");
        setCurrentAmount("0");
        setDeadline("");
    };

    const calculateProgress = (current: number, target: number) => {
        if (target <= 0) return 0;
        return Math.min(100, Math.round((current / target) * 100));
    };

    return (
        <div className="container py-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Financial Goals</h1>
                    <p className="text-muted-foreground mt-1">Set targets and achieve your goals.</p>
                </div>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 shadow-lg">
                            <Plus className="w-4 h-4" /> New Goal
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Create Savings Goal</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label>Goal Name</Label>
                                <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. New Macbook" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Target Amount ($)</Label>
                                <Input type="number" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} placeholder="2000" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Already Saved ($)</Label>
                                <Input type="number" value={currentAmount} onChange={e => setCurrentAmount(e.target.value)} placeholder="0" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Deadline (Optional)</Label>
                                <Input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
                            </div>
                        </div>
                        <Button onClick={handleAdd} className="w-full">Create Goal</Button>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Goals Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {goals?.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-muted-foreground bg-muted/20 rounded-lg border border-dashed">
                        <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-medium">No goals set yet</h3>
                        <p>Start saving for something special today.</p>
                    </div>
                ) : (
                    goals?.map((goal) => (
                        <Card key={goal.id} className="flex flex-col relative group overflow-hidden">
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <CardTitle>{goal.name}</CardTitle>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-muted-foreground hover:text-destructive absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                                        onClick={() => deleteGoal(goal.id)}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                                <div className="text-2xl font-bold">
                                    ${goal.current_amount} <span className="text-sm font-normal text-muted-foreground">/ ${goal.target_amount}</span>
                                </div>
                            </CardHeader>
                            <CardContent className="pb-2 flex-grow">
                                <Progress value={calculateProgress(goal.current_amount, goal.target_amount)} className="h-3 my-2" />
                                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                    <span>{calculateProgress(goal.current_amount, goal.target_amount)}% achieved</span>
                                    {goal.deadline && (
                                        <span className="flex items-center gap-1">
                                            <CalendarIcon className="w-3 h-3" />
                                            {format(new Date(goal.deadline), 'MMM d, yyyy')}
                                        </span>
                                    )}
                                </div>
                            </CardContent>
                            <CardFooter className="pt-2">
                                <div className="w-full flex gap-2">
                                    <Input
                                        type="number"
                                        placeholder="Add amount..."
                                        className="h-8 text-xs"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                const val = parseFloat((e.target as HTMLInputElement).value);
                                                if (!isNaN(val)) {
                                                    updateGoal({
                                                        id: goal.id,
                                                        updates: { current_amount: goal.current_amount + val }
                                                    });
                                                    (e.target as HTMLInputElement).value = "";
                                                }
                                            }
                                        }}
                                    />
                                    <Button size="sm" variant="outline" className="h-8">Add</Button>
                                </div>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
