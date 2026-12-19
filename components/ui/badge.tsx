import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors duration-150",
  {
    variants: {
      variant: {
        default: "border-[#DCE5EE] bg-[#F3F7FB] text-[#0B1B2B]",
        blue: "border-[#1E6FD9]/25 bg-[#1E6FD9]/10 text-[#1E6FD9]",
        gold: "border-[#B8943F]/40 bg-[#B8943F]/10 text-[#8A6D29]",
        navy: "border-white/15 bg-white/10 text-white",
        outline: "border-[#DCE5EE] bg-white text-[#5A6B7D]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
