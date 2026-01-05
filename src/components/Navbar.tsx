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

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <nav className="flex items-center gap-2 p-2 rounded-full bg-blue-600 shadow-xl border border-white/10">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center justify-center p-2 rounded-full transition-all duration-300 ease-in-out",
                                isActive
                                    ? "bg-white text-blue-600 px-4"
                                    : "text-white/80 hover:bg-white/10 px-2"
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
