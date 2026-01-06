import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Mail, User, Pendant, Save, Loader2, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export default function Settings() {
    const { user, profile, signOut } = useAuth();

    // Local state for editing
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState("");
    const [editAvatar, setEditAvatar] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    // Sync state with profile
    useEffect(() => {
        if (profile) {
            setEditName(profile.full_name || "");
            setEditAvatar(profile.avatar_url || "");
        } else if (user?.user_metadata) {
            setEditName(user.user_metadata.full_name || "");
            setEditAvatar(user.user_metadata.avatar_url || "");
        }
    }, [profile, user]);

    // Prioritize profile data (synced from DB), fallback to metadata
    const name = profile?.full_name || user?.user_metadata?.full_name || "User";
    const avatar = profile?.avatar_url || user?.user_metadata?.avatar_url || "";
    const email = user?.email || "";

    const handleSave = async () => {
        if (!user) return;
        setIsSaving(true);
        try {
            const { error } = await supabase
                .from('profiles')
                .upsert({
                    id: user.id,
                    full_name: editName,
                    avatar_url: editAvatar,
                    updated_at: new Date().toISOString()
                });

            if (error) throw error;

            toast.success("Profile updated!");
            setIsEditing(false);
            // Optionally force refresh or rely on realtime subscription in AuthContext if configured, 
            // but AuthContext usually just fetches once. We might need to manually update context or just wait for reload.
            // For now, assume optimistic or reload.
            window.location.reload(); // Simple way to refresh context
        } catch (error: any) {
            toast.error("Failed to update profile: " + error.message);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="container py-6 max-w-lg mx-auto">
            <h1 className="text-3xl font-bold mb-6">Account</h1>

            <Card className="overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>

                <CardHeader className="relative pt-0 pb-8">
                    <div className="absolute -top-16 left-6 group">
                        <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                            <AvatarImage src={isEditing ? editAvatar : avatar} />
                            <AvatarFallback className="text-4xl">{name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </div>
                    <div className="flex justify-end pt-4">
                        {!isEditing ? (
                            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                                Edit Profile
                            </Button>
                        ) : (
                            <div className="flex gap-2">
                                <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)} disabled={isSaving}>
                                    <X className="w-4 h-4" />
                                </Button>
                                <Button size="sm" onClick={handleSave} disabled={isSaving}>
                                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                </Button>
                            </div>
                        )}
                    </div>
                </CardHeader>

                <CardContent className="space-y-6 pt-0">
                    {isEditing ? (
                        <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Display Name</Label>
                                <Input
                                    id="name"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="avatar">Avatar URL</Label>
                                <Input
                                    id="avatar"
                                    value={editAvatar}
                                    onChange={(e) => setEditAvatar(e.target.value)}
                                    placeholder="https://..."
                                />
                                <p className="text-xs text-muted-foreground">Link to an image file.</p>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <h2 className="text-2xl font-bold">{name}</h2>
                            <p className="text-muted-foreground flex items-center gap-2 mt-1">
                                <Mail className="w-4 h-4" /> {email}
                            </p>
                        </div>
                    )}

                    <div className="border-t pt-6">
                        <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <User className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Account Type</p>
                                    <p className="text-xs text-muted-foreground">Standard (Supabase)</p>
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
