import { AppSidebar } from "@/components/shared/AppSidebar";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Outlet, useLocation } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { HelpCircle } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/": "Football Quiz",
  "/who-are-ya": "Who Are Ya?",
  "/career-path": "Career Path",
  "/missing-xi": "Missing XI",
};

export const MainLayout = () => {
  const location = useLocation();
  const pageTitle = pageTitles[location.pathname] || "Football Quiz";

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-background">
        <header className="flex h-14 items-center border-b border-border px-4">
          <SidebarTrigger className="text-muted-foreground hover:text-foreground hover:bg-accent" />
          <h1 className="flex-1 text-center text-lg font-bold text-foreground">
            {pageTitle}
          </h1>
          <div className="flex items-center gap-1">
            <button
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label="Help"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};
