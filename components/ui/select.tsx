"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectContextValue {
  value: string;
  onValueChange: (value: string) => void;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  labels: Map<string, React.ReactNode>;
}

const SelectContext = React.createContext<SelectContextValue | null>(null);

function extractItemLabels(
  children: React.ReactNode,
  map: Map<string, React.ReactNode>
) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    const props = child.props as {
      value?: string;
      children?: React.ReactNode;
    };
    if (typeof props.value === "string" && child.type === SelectItem) {
      map.set(props.value, props.children);
    } else if (props.children) {
      extractItemLabels(props.children, map);
    }
  });
}

interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

function Select({
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  children,
}: SelectProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const value = controlledValue !== undefined ? controlledValue : uncontrolledValue;

  const handleValueChange = React.useCallback(
    (next: string) => {
      if (controlledValue === undefined) {
        setUncontrolledValue(next);
      }
      onValueChange?.(next);
      setOpen(false);
    },
    [controlledValue, onValueChange]
  );

  const labels = React.useMemo(() => {
    const map = new Map<string, React.ReactNode>();
    extractItemLabels(children, map);
    return map;
  }, [children]);

  React.useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <SelectContext.Provider
      value={{
        value,
        onValueChange: handleValueChange,
        open,
        setOpen,
        labels,
      }}
    >
      <div ref={containerRef} className="relative">
        {children}
      </div>
    </SelectContext.Provider>
  );
}

const SelectGroup = ({ children }: { children: React.ReactNode }) => (
  <div>{children}</div>
);

function SelectValue({ placeholder }: { placeholder?: string }) {
  const ctx = React.useContext(SelectContext);
  if (!ctx) return null;
  const label = ctx.labels.get(ctx.value);
  return <span className="truncate">{label ?? placeholder ?? ""}</span>;
}

const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...props }, ref) => {
  const ctx = React.useContext(SelectContext);
  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={ctx?.open ?? false}
      aria-haspopup="listbox"
      onClick={(e) => {
        ctx?.setOpen((o) => !o);
        onClick?.(e);
      }}
      className={cn(
        "flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-[#DCE5EE] bg-white px-3.5 py-2 text-sm text-[#0B1B2B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0] focus-visible:border-[#1E6FD9] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown
        className={cn(
          "h-4 w-4 text-[#5A6B7D] shrink-0 transition-transform duration-150",
          ctx?.open && "rotate-180"
        )}
      />
    </button>
  );
});
SelectTrigger.displayName = "SelectTrigger";

function SelectContent({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
  position?: "popper" | "item-aligned";
}) {
  const ctx = React.useContext(SelectContext);
  if (!ctx?.open) return null;

  return (
    <div
      role="listbox"
      className={cn(
        "absolute left-0 right-0 top-[calc(100%+4px)] z-50 max-h-72 overflow-y-auto rounded-xl border border-[#DCE5EE] bg-white p-1 text-[#0B1B2B] shadow-lg",
        className
      )}
    >
      {children}
    </div>
  );
}

function SelectItem({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = React.useContext(SelectContext);
  const selected = ctx?.value === value;

  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      onClick={() => ctx?.onValueChange(value)}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-lg py-2.5 pl-8 pr-3 text-left text-sm outline-none transition-colors duration-100 hover:bg-[#F3F7FB] focus-visible:bg-[#F3F7FB]",
        selected && "bg-[#F3F7FB] font-medium text-[#0A2540]",
        className
      )}
    >
      <span className="absolute left-2.5 flex h-3.5 w-3.5 items-center justify-center">
        {selected && <Check className="h-4 w-4 text-[#1E6FD9]" />}
      </span>
      <span className="truncate">{children}</span>
    </button>
  );
}

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem,
};
