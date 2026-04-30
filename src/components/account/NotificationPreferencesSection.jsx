import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

export const NotificationPreferencesSection = ({ profile, setProfile }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <div className="text-sm text-muted-foreground">Receive notifications about your prompts and groups</div>
            </div>
            <Switch
              checked={profile.notifications.email}
              onCheckedChange={(checked) =>
                setProfile((prev) => ({
                  ...prev,
                  notifications: { ...prev.notifications, email: checked },
                }))
              }
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Marketing Emails</Label>
              <div className="text-sm text-muted-foreground">Receive updates about new features and promotions</div>
            </div>
            <Switch
              checked={profile.notifications.marketing}
              onCheckedChange={(checked) =>
                setProfile((prev) => ({
                  ...prev,
                  notifications: { ...prev.notifications, marketing: checked },
                }))
              }
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
