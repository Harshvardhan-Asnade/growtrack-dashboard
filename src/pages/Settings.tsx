import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Mail, User } from "lucide-react";

export default function Settings() {
    const { user, profile, signOut } = useAuth();

    // Prioritize profile data (synced from DB), fallback to metadata
    const name = profile?.full_name || user?.user_metadata?.full_name || "User";
    const avatar = profile?.avatar_url || user?.user_metadata?.avatar_url || "";
    const email = user?.email || "";

    return (
        <div className="container py-6 max-w-lg mx-auto">
            <h1 className="text-3xl font-bold mb-6">Account</h1>

            <Card className="overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>

                <CardHeader className="relative pt-0 pb-8">
                    <div className="absolute -top-16 left-6">
                        <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                            <AvatarImage src={avatar} />
                            <AvatarFallback className="text-4xl">{name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6 pt-6">
                    <div>
                        <h2 className="text-2xl font-bold">{name}</h2>
                        <p className="text-muted-foreground flex items-center gap-2 mt-1">
                            <Mail className="w-4 h-4" /> {email}
                        </p>
                    </div>

                    <div className="border-t pt-6">
                        <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <User className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Account Type</p>
                                    <p className="text-xs text-muted-foreground">Google (Supabase)</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Button
                        variant="destructive"
                        className="w-full gap-2"
                        onClick={() => signOut()}
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
