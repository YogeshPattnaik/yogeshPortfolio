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
        "backdrop-blur-lg border border-primary/20 rounded-lg shadow-lg shadow-primary/10",
        "bg-card-bg-light dark:bg-card-bg-dark",
        className
      )}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
