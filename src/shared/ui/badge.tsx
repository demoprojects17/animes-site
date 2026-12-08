import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition",
  {
    variants: {
      variant: {
        default: "bg-[var(--accent-primary)] text-white",
        secondary: "bg-[var(--bg-surface)] text-[var(--text-primary)]",
        light: "bg-zinc-200/90 text-zinc-900 shadow backdrop-blur-xs",
        dark: "border border-white/15 bg-zinc-950/85 text-zinc-100 shadow",
        amber: "bg-amber-500/15 text-amber-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
