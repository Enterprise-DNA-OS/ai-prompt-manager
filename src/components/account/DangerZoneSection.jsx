import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const DangerZoneSection = ({ onDeleteAccount, loading }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-red-600">Danger Zone</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <Button variant="destructive" onClick={onDeleteAccount} disabled={loading}>
          {loading ? "Deleting..." : "Delete Account"}
        </Button>
      </CardContent>
    </Card>
  );
};
