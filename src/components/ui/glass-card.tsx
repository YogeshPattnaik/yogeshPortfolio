import { cn } from "@/lib/utils";
import type React from "react";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "bg-[var(--card-bg-light)] dark:bg-[var(--card-bg-dark)] backdrop-blur-lg border border-white/20 dark:border-white/10 rounded-2xl shadow-lg",
        className
      )}
    >
      {children}
    </div>
  );
}
