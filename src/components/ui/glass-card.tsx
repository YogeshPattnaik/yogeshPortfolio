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
        "bg-[var(--card-bg-light)] dark:bg-[var(--card-bg-dark)] backdrop-blur-lg border border-primary/20 rounded-lg shadow-lg shadow-primary/10",
        className
      )}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
