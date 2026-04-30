import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { UserIcon, LogOutIcon } from "lucide-react";

export function UserNav({ isCollapsed }) {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  if (!user) {
    return (
      <div className={`flex ${isCollapsed ? 'justify-center' : 'items-center gap-4'}`}>
        {!isCollapsed && <Button variant="ghost" onClick={() => navigate("/signin")}>Sign Up</Button>}
        <Button onClick={() => navigate("/signin")} className={isCollapsed ? 'w-8 h-8 p-0' : ''}>
          {isCollapsed ? '→' : 'Sign In'}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Button
        onClick={() => navigate("/app/account")}
        variant="ghost"
        className="w-full group relative overflow-hidden transition-all duration-300 h-11 hover:bg-brand-blue/5 dark:hover:bg-brand-blue/10 justify-start pl-3"
      >
        <span className="relative z-10 flex items-center">
          <span className={`text-brand-yellow ${isCollapsed ? 'mr-0' : 'mr-3'}`}>
            <UserIcon className="h-4 w-4" />
          </span>
          {!isCollapsed && <span className="font-medium text-foreground text-base">Accounts</span>}
        </span>
      </Button>

      <Button
        onClick={signOut}
        variant="ghost"
        className="w-full group relative overflow-hidden transition-all duration-300 h-11 hover:bg-brand-blue/5 dark:hover:bg-brand-blue/10 justify-start pl-3"
      >
        <span className="relative z-10 flex items-center">
          <span className={`text-brand-pink ${isCollapsed ? 'mr-0' : 'mr-3'}`}>
            <LogOutIcon className="h-4 w-4" />
          </span>
          {!isCollapsed && <span className="font-medium text-foreground text-base">Sign Out</span>}
        </span>
      </Button>
    </div>
  );
}

export default UserNav;