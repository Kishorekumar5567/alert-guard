"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { useReminderStore } from "@/store/reminder.store";
import { Search, Plus, Bell, Command, Menu } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const setSearchQuery = useReminderStore((state) => state.setSearchQuery);

  const getPageTitles = () => {
    if (pathname.includes("/dashboard")) {
      return {
        title: "Overview",
        subtitle: "Welcome back, Dr. Balaji. Here's what's happening today.",
      };
    }
    if (pathname.includes("/reminders")) {
      return {
        title: "All Reminders",
        subtitle: "Manage and track all your scheduled financial events.",
      };
    }
    if (pathname.includes("/calendar")) {
      return {
        title: "Planner",
        subtitle: "Visual timeline of upcoming deadlines.",
      };
    }
    if (pathname.includes("/analytics")) {
      return {
        title: "Intelligence",
        subtitle: "AI-driven liquidity forecasts and cash flow analysis.",
      };
    }
    if (pathname.includes("/pricing")) {
      return {
        title: "Plans & Billing",
        subtitle: "Manage your subscription and upgrade options.",
      };
    }
    return { title: "Alert Guard", subtitle: "" };
  };

  const { title, subtitle } = getPageTitles();

  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-xl border-b border-border flex items-center justify-between px-6 lg:px-10 h-16">
      
      <div className="flex items-center gap-4 flex-1">
        <button className="md:hidden p-2 -ml-2 text-muted-foreground hover:text-foreground">
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-foreground">{title}</h1>
          {/* Subtitle hidden on small screens for cleaner look */}
          <p className="text-sm text-muted-foreground hidden sm:block">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 lg:gap-4">
        
        {/* Command Palette / Search Mock */}
        <div className="relative hidden md:flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-64 pl-9 pr-12 rounded-full border border-border bg-secondary/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          <div className="absolute right-3 flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </div>

        {/* Currency Selector (Minimal) */}
        <select
          className="h-9 px-3 text-sm rounded-full border border-border bg-card hover:bg-secondary/50 transition-colors cursor-pointer outline-none hidden sm:block"
          defaultValue="India"
        >
          <option value="India">INR (₹)</option>
          <option value="United States">USD ($)</option>
          <option value="United Kingdom">GBP (£)</option>
          <option value="Europe">EUR (€)</option>
        </select>

        {/* Notifications */}
        <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-destructive rounded-full border border-background"></span>
        </button>

        <ThemeToggle />

        {/* Primary Action Button */}
        <button 
          onClick={() => useReminderStore.getState().openModal()}
          className="h-9 px-4 ml-2 bg-primary text-primary-foreground font-medium text-sm rounded-full hover:bg-primary/90 transition-all flex items-center gap-2 hover-lift shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Reminder</span>
        </button>

      </div>
    </header>
  );
}
