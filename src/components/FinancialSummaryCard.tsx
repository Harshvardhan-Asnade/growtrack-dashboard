
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinance } from "@/hooks/useFinance";
import { Wallet, TrendingUp, TrendingDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

const FinancialSummaryCard = () => {
    const { transactions, isLoading } = useFinance();

    if (isLoading) {
        return <Skeleton className="h-[200px] w-full rounded-xl" />;
    }

    const totalIncome = transactions?.filter(t => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
    const totalExpense = transactions?.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
    const balance = totalIncome - totalExpense;

    return (
        <Card className="hover:shadow-lg transition-all duration-300 border-primary/10 bg-gradient-to-br from-card to-primary/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    Financial Overview
                </CardTitle>
                <Link to="/expenses" className="text-xs text-primary hover:underline flex items-center gap-1">
                    Details <ArrowRight className="w-3 h-3" />
                </Link>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-4">
                    <div>
                        <span className="text-xs text-muted-foreground">Total Balance</span>
                        <div className="text-2xl font-bold flex items-center gap-2">
                            <Wallet className="w-5 h-5 text-primary" />
                            ${balance.toFixed(2)}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-emerald-500/10 p-2 rounded-lg">
                            <div className="flex items-center gap-1 text-xs text-emerald-600 mb-1">
                                <TrendingUp className="w-3 h-3" /> Income
                            </div>
                            <div className="text-lg font-semibold text-emerald-700">
                                +${totalIncome.toFixed(0)}
                            </div>
                        </div>
                        <div className="bg-rose-500/10 p-2 rounded-lg">
                            <div className="flex items-center gap-1 text-xs text-rose-600 mb-1">
                                <TrendingDown className="w-3 h-3" /> Expenses
                            </div>
                            <div className="text-lg font-semibold text-rose-700">
                                -${totalExpense.toFixed(0)}
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default FinancialSummaryCard;
