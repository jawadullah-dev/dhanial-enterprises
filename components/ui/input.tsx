import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex min-h-[44px] w-full rounded-lg border border-[#DCE5EE] bg-white px-3.5 py-2 text-sm text-[#0B1B2B] placeholder:text-[#5A6B7D] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0] focus-visible:border-[#1E6FD9] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
