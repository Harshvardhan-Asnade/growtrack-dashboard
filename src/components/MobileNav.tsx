import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Wallet, Target, Settings } from "lucide-react";

const MobileNav = () => {
    const { pathname } = useLocation();

    const links = [
        { href: "/", label: "Home", icon: LayoutDashboard },
        { href: "/expenses", label: "Expenses", icon: Wallet },
        { href: "/goals", label: "Goals", icon: Target },
        { href: "/settings", label: "Settings", icon: Settings },
    ];

    return (
        <div className="fixed bottom-0 left-0 z-50 w-full border-t bg-background/80 backdrop-blur-lg xl:hidden transition-transform duration-300 pb-safe">
            <nav className="flex items-center justify-around h-16 px-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;

                    return (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={cn(
                                "flex flex-col items-center justify-center gap-1 rounded-2xl w-full h-full text-[10px] font-medium transition-colors",
                                isActive
                                    ? "text-primary bg-primary/5"
                                    : "text-muted-foreground hover:bg-secondary/50"
                            )}
                        >
                            <Icon className={cn("h-5 w-5 mb-0.5", isActive && "fill-current")} />
                            {link.label}
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
};

export default MobileNav;
