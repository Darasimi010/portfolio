"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={resolvedTheme === "dark"}
      className="relative inline-flex items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100/80 p-2 text-slate-700 shadow-xs transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300"
      title={`Switch to ${nextTheme} mode`}
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        {resolvedTheme === "dark" ? (
          <Moon className="h-4 w-4 text-indigo-300" aria-hidden="true" />
        ) : (
          <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
        )}
      </span>
      {showLabel && (
        <span className="ml-2 text-xs font-medium">
          {resolvedTheme === "dark" ? "Dark mode" : "Light mode"}
        </span>
      )}
    </button>
  );
}
