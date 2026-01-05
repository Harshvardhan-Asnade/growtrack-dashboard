import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut, LogIn } from "lucide-react";

const Navbar = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signOut();
        navigate("/auth");
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
                <div className="mr-4 flex">
                    <Link to="/" className="mr-6 flex items-center space-x-2">
                        <span className="hidden font-bold sm:inline-block">
                            GrowTrack
                        </span>
                    </Link>
                    <div className="hidden md:flex gap-6 items-center">
                        <Link to="/" className="text-sm font-medium transition-colors hover:text-primary">Dashboard</Link>
                        <Link to="/expenses" className="text-sm font-medium transition-colors hover:text-primary">Expenses</Link>
                        <Link to="/goals" className="text-sm font-medium transition-colors hover:text-primary">Goals</Link>
                        <Link to="/settings" className="text-sm font-medium transition-colors hover:text-primary">Settings</Link>
                    </div>
                </div>
                <div className="flex flex-1 items-center justify-end space-x-2">
                    {user ? (
                        <button
                            onClick={handleSignOut}
                            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            Sign Out
                        </button>
                    ) : (
                        <Link
                            to="/auth"
                            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
                        >
                            <LogIn className="mr-2 h-4 w-4" />
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
