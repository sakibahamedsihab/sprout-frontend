import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)] text-[var(--color-foreground)] overflow-hidden",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";
