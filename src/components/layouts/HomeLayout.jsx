import { Link } from "react-router-dom";
import { UserNav } from "@/components/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { BackgroundElements } from "./BackgroundElements";
import { FEATURES } from '@/config/features';

export function HomeLayout({ children }) {
  const { user } = useAuth();

  return (
    <div className="relative min-h-screen bg-background">

      {/* Fixed background that stays in view while scrolling */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <BackgroundElements />
      </div>

      {/* Navigation */}
      <header className="bg-background/95 backdrop-blur-sm relative z-10">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center">
              <Link to="/" className="font-mono text-2xl font-semibold bg-gradient-to-r from-primary to-brand-pink bg-clip-text text-transparent">
                Prompt[Array]
              </Link>
            </div>

            <div className="flex items-center space-x-8">
              {!user ? (
                <>
                  <Link to="/signup" className="text-base text-muted-foreground hover:text-primary transition-colors">
                    Sign Up
                  </Link>
                  <Link
                    to="/signin"
                    className="inline-flex items-center justify-center px-6 py-2.5 text-base font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-md transition-all hover:translate-y-[-1px] hover:shadow-lg hover:shadow-primary/25"
                  >
                    Sign In
                  </Link>
                </>
              ) : (
                <UserNav />
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
