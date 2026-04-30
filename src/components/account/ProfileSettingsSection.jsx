import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AvatarSelector } from "@/components/account";

export const ProfileSettingsSection = ({ user, profile, setProfile, onSave, loading }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSave} className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={user?.email || ""} disabled className="bg-gray-50" />
            </div>

            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.full_name}
                onChange={(e) => setProfile((prev) => ({ ...prev, full_name: e.target.value }))}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                value={profile.company}
                onChange={(e) => setProfile((prev) => ({ ...prev, company: e.target.value }))}
                placeholder="Enter your company name"
              />
            </div>

            <div>
              <Label>Profile Picture</Label>
              <div className="flex items-center space-x-4">
                <AvatarSelector
                  currentAvatar={profile.avatar_url}
                  onAvatarChange={(url) => setProfile((prev) => ({ ...prev, avatar_url: url }))}
                >
                  <Button variant="outline" type="button">
                    Change Avatar
                  </Button>
                </AvatarSelector>
                {profile.avatar_url && <img src={profile.avatar_url} alt="Current avatar" className="h-12 w-12 rounded-full" />}
              </div>
            </div>
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
