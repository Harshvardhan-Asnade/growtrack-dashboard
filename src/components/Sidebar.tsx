import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Wallet,
    Target,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const Sidebar = () => {
    const { pathname } = useLocation();
    const { signOut } = useAuth();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const links = [
        { href: "/", label: "Dashboard", icon: LayoutDashboard },
        { href: "/expenses", label: "Expenses", icon: Wallet },
        { href: "/goals", label: "Goals", icon: Target },
        { href: "/settings", label: "Settings", icon: Settings },
    ];

    return (
        <aside
            className={cn(
                "hidden border-r bg-card transition-all duration-300 xl:flex flex-col relative",
                isCollapsed ? "w-20" : "w-64"
            )}
        >
            <div className="flex h-16 items-center border-b px-4 justify-between">
                <Link to="/" className={cn("flex items-center gap-2 font-bold text-xl overflow-hidden", isCollapsed && "justify-center w-full")}>
                    <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
                        <LayoutDashboard size={20} />
                    </div>
                    {!isCollapsed && <span className="bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">GrowTrack</span>}
                </Link>
            </div>

            <Button
                variant="ghost"
                size="icon"
                className="absolute -right-3 top-[3.75rem] h-6 w-6 rounded-full border bg-background shadow-md z-10"
                onClick={() => setIsCollapsed(!isCollapsed)}
            >
                {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </Button>

            <div className="flex-1 overflow-y-auto py-6 px-3">
                <nav className="grid gap-2">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.href}
                                to={link.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:text-primary",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted",
                                    isCollapsed && "justify-center px-2"
                                )}
                                title={link.label}
                            >
                                <Icon className="h-5 w-5" />
                                {!isCollapsed && <span>{link.label}</span>}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="border-t p-3">
                <button
                    onClick={() => signOut()}
                    className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/10 hover:text-destructive",
                        isCollapsed && "justify-center px-2"
                    )}
                    title="Sign Out"
                >
                    <LogOut className="h-5 w-5" />
                    {!isCollapsed && <span>Sign Out</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
