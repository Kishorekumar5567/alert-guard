"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { showToast } from "@/lib/toast";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition-colors" aria-label="Toggle Theme">
        <Sun className="w-5 h-5" />
      </button>
    );
  }

  return (
    <button
      className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition-colors group"
      onClick={() => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        showToast(
          newTheme === "dark" ? "Dark Mode Enabled" : "Light Mode Enabled",
          newTheme === "dark" ? "Switched to high-contrast dark theme." : "Switched to standard light theme.",
          "info"
        );
      }}
      aria-label="Toggle Theme"
      title="Toggle Dark Mode"
    >
      <div className="relative w-5 h-5">
        <Sun className="absolute inset-0 w-5 h-5 transition-all duration-300 dark:scale-0 dark:-rotate-90 scale-100 rotate-0 group-hover:text-amber-500" />
        <Moon className="absolute inset-0 w-5 h-5 transition-all duration-300 dark:scale-100 dark:rotate-0 scale-0 rotate-90 group-hover:text-blue-400" />
      </div>
    </button>
  );
}
