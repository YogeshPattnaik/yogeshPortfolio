import { cn } from "@/lib/utils";
import type React from "react";

type SectionProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
};

export function Section({ id, children, className, as: Component = "section" }: SectionProps) {
  return (
    <Component id={id} className={cn("w-full max-w-5xl px-4 py-16 sm:px-6 lg:px-8", className)}>
      {children}
    </Component>
  );
}
