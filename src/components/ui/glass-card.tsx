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
        "bg-card/40 dark:bg-card/20 backdrop-blur-lg border border-white/20 dark:border-white/10 rounded-2xl shadow-lg",
        className
      )}
    >
      {children}
    </div>
  );
}
