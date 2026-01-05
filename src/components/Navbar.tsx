import { Link, useLocation } from "react-router-dom";
import { Home, BarChart2, User, List } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const location = useLocation();

    const navItems = [
        { name: "Home", path: "/", icon: Home },
        { name: "Habits", path: "/habits", icon: List },
        { name: "Analyze", path: "/analytics", icon: BarChart2 },
        { name: "Profile", path: "/settings", icon: User },
    ];

    if (location.pathname === "/auth") {
        return null;
    }

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <nav className="flex items-center gap-1 p-1.5 rounded-full bg-background/90 border border-border/40 backdrop-blur-xl shadow-lg ring-1 ring-white/10">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center justify-center p-2.5 rounded-full transition-all duration-300 ease-out",
                                isActive
                                    ? "bg-primary text-primary-foreground px-5 shadow-md scale-105"
                                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50 px-2.5"
                            )}
                        >
                            <Icon className={cn("w-5 h-5", isActive && "mr-2")} />
                            {isActive && (
                                <span className="text-sm font-semibold whitespace-nowrap animate-in fade-in slide-in-from-right-2 duration-200">
                                    {item.name}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
};

export default Navbar;
