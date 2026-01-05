
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/`,
                },
            });

            if (error) throw error;
        } catch (error: unknown) {
            const err = error as Error;
            toast({
                variant: "destructive",
                title: "Error",
                description: err.message,
            });
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Card className="w-full max-w-4xl grid lg:grid-cols-2 p-0 overflow-hidden shadow-xl border-none">
                {/* Left Panel - Hero/Info */}
                <div className="flex flex-col justify-center items-center p-8 lg:p-12 bg-primary/5 dark:bg-primary/10 text-center">
                    <div className="w-full max-w-sm space-y-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                            <svg
                                className="w-6 h-6 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.2-2.85.582-4.166m8.717 10.66c-1.636 1.15-3.084 1.848-5.32 1.848-1.776 0-3.32-.387-4.695-1" />
                            </svg>
                        </div>
                        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
                            Welcome Back
                        </h1>
                        <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">
                            Sign in to GrowTrack to manage your expenses, set goals, and track your financial growth all in one place.
                        </p>
                    </div>
                </div>

                {/* Right Panel - Action */}
                <div className="flex flex-col justify-center items-center p-8 lg:p-12 bg-card">
                    <div className="w-full max-w-xs space-y-6">
                        <div className="space-y-2 text-center lg:text-left">
                            <h2 className="text-lg font-semibold">Sign In</h2>
                            <p className="text-sm text-muted-foreground">
                                Continue with your Google account
                            </p>
                        </div>

                        <Button
                            type="button"
                            size="lg"
                            className="w-full flex items-center justify-center gap-3 relative overflow-hidden transition-all hover:scale-[1.02]"
                            onClick={handleGoogleLogin}
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Connecting...
                                </span>
                            ) : (
                                <>
                                    <div className="absolute left-4 bg-white rounded-full p-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 0 24 24" width="16">
                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                            <path d="M5.84 14.17c-.22-.66-.35-1.36-.35-2.17s.13-1.51.35-2.17V7.69H2.18C.8 10.43.8 13.57 2.18 16.31l3.66-2.84z" fill="#FBBC05" />
                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.69l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                        </svg>
                                    </div>
                                    <span className="pl-6">Sign in with Google</span>
                                </>
                            )}
                        </Button>

                        <div className="text-center text-xs text-muted-foreground mt-4">
                            By clicking continue, you agree to our{" "}
                            <span className="underline hover:text-primary cursor-pointer">Terms of Service</span> and{" "}
                            <span className="underline hover:text-primary cursor-pointer">Privacy Policy</span>.
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Auth;
