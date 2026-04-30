import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase.ts";
import {
  ProfileSettingsSection,
  NotificationPreferencesSection,
  PasswordSection,
  DangerZoneSection,
} from "@/components/account";

const Account = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    full_name: user?.user_metadata?.full_name || "",
    avatar_url: user?.user_metadata?.avatar_url || "",
    company: user?.user_metadata?.company || "",
    notifications: {
      email: true,
      marketing: false,
    },
  });

  useEffect(() => {
    if (user?.user_metadata) {
      setProfile((prev) => ({
        ...prev,
        ...user.user_metadata,
        notifications: user.user_metadata.notifications || {
          email: true,
          marketing: false,
        },
      }));
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate avatar URL
      if (profile.avatar_url && !profile.avatar_url.match(/^https?:\/\/.+/)) {
        throw new Error("Invalid avatar URL format. Must start with http:// or https://");
      }

      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: profile.full_name,
          avatar_url: profile.avatar_url,
          company: profile.company,
          notifications: profile.notifications,
        },
      });

      if (error) throw error;
      toast.success("Account settings saved successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;
    const currentPassword = form.current.value;
    const newPassword = form.new.value;
    const confirmPassword = form.confirm.value;

    // Password validation
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    if (!/[A-Z]/.test(newPassword)) {
      toast.error("Password must contain at least one uppercase letter");
      return;
    }

    if (!/[0-9]/.test(newPassword)) {
      toast.error("Password must contain at least one number");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords don't match");
      return;
    }

    setLoading(true);
    try {
      // First verify current password
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });

      if (signInError) {
        toast.error("Current password is incorrect");
        return;
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;
      toast.success("Password updated successfully!");
      form.reset();
    } catch (error) {
      console.error("Error updating password:", error);
      toast.error("Failed to update password: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.rpc("delete_user_account");
      if (error) throw error;

      await signOut();
      navigate("/");
      toast.success("Account deleted successfully");
    } catch (error) {
      console.error("Error deleting account:", error);
      toast.error("Failed to delete account: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 lg:p-8 md:ml-0 ml-16">
      <Button variant="ghost" onClick={() => navigate("/app")} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <div className="max-w-4xl mx-auto space-y-6">
        <ProfileSettingsSection
          user={user}
          profile={profile}
          setProfile={setProfile}
          onSave={handleSave}
          loading={loading}
        />

        <NotificationPreferencesSection
          profile={profile}
          setProfile={setProfile}
        />

        <PasswordSection
          onPasswordUpdate={handlePasswordUpdate}
          loading={loading}
        />

        <DangerZoneSection
          onDeleteAccount={handleDeleteAccount}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Account;
