import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-[44px] px-4 py-2 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#1E6FD9] text-white hover:bg-[#175BB5]",
        navy: "bg-[#0A2540] text-white hover:bg-[#061A2E]",
        whatsapp:
          "bg-[#25D366] text-[#061A2E] font-semibold hover:bg-[#1DAE54] hover:text-white",
        "whatsapp-outline":
          "border border-[#25D366] bg-white text-[#15803D] font-medium hover:bg-[#25D366]/10",
        outline:
          "border border-[#DCE5EE] bg-white text-[#0B1B2B] hover:bg-[#F3F7FB] hover:border-[#1E6FD9]/40",
        "outline-light":
          "border border-white/25 bg-white/5 text-white hover:bg-white/15",
        ghost: "text-[#0B1B2B] hover:bg-[#F3F7FB]",
        link: "text-[#1E6FD9] underline-offset-4 hover:underline min-h-0 px-0 py-0",
      },
      size: {
        default: "min-h-[44px] px-4 py-2",
        sm: "min-h-[38px] rounded-lg px-3 text-xs",
        lg: "min-h-[48px] rounded-xl px-6 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
