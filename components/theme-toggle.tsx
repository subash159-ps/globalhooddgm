"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border border-border bg-muted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        isDark && "bg-primary",
        className,
      )}
    >
      <Sun className="absolute left-2 size-4 text-amber-500" aria-hidden />
      <Moon className="absolute right-2 size-4 text-slate-500 dark:text-slate-900" aria-hidden />
      <span
        className={cn(
          "absolute left-0.5 size-6 rounded-full bg-white shadow transition-transform duration-200",
          isDark && "translate-x-6",
        )}
      />
    </button>
  );
}
