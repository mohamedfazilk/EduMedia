import { Link, useLocation } from "wouter";
import { Home, Search, Heart, User, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MobileShell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  // Hide nav on splash screen or detail screen if desired
  const hideNav = location === "/" || location.startsWith("/spot/");

  return (
    <div className="min-h-screen bg-neutral-100 flex justify-center">
      <div className="w-full max-w-[480px] bg-background min-h-screen shadow-2xl relative flex flex-col overflow-hidden">
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-20 no-scrollbar">
          {children}
        </main>

        {/* Bottom Navigation */}
        {!hideNav && (
          <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
            <div className="w-full max-w-[480px] bg-white border-t border-border px-6 py-3 flex justify-between items-center pointer-events-auto pb-safe">
              <Link href="/home">
                <a className={cn("flex flex-col items-center gap-1 transition-colors", location === "/home" ? "text-primary" : "text-muted-foreground")}>
                  <Home size={24} strokeWidth={location === "/home" ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">Home</span>
                </a>
              </Link>
              
              <Link href="/search">
                <a className={cn("flex flex-col items-center gap-1 transition-colors", location === "/search" ? "text-primary" : "text-muted-foreground")}>
                  <Search size={24} strokeWidth={location === "/search" ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">Search</span>
                </a>
              </Link>

              {/* Floating Action Button Style for Center? Or just standard. Let's do standard for now but maybe elevated. */}
              
              <Link href="/saved">
                <a className={cn("flex flex-col items-center gap-1 transition-colors", location === "/saved" ? "text-primary" : "text-muted-foreground")}>
                  <Heart size={24} strokeWidth={location === "/saved" ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">Saved</span>
                </a>
              </Link>

              <Link href="/profile">
                <a className={cn("flex flex-col items-center gap-1 transition-colors", location === "/profile" ? "text-primary" : "text-muted-foreground")}>
                  <User size={24} strokeWidth={location === "/profile" ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">Profile</span>
                </a>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
