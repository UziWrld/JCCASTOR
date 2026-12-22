import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 min-h-11",
  {
    variants: {
      variant: {
        // WCAG 2.2 AA: texto #0A0A0B sobre naranja #E86A17 (~6:1). Prohibido texto blanco.
        default: "bg-brand-500 text-carbon-950 hover:bg-brand-600",
        secondary: "bg-slate-brand text-white hover:bg-slate-brand/90",
        outline:
          "border border-stone-300 bg-transparent text-carbon-950 hover:bg-stone-100",
        outlineDark:
          "border border-graphite-700 bg-transparent text-paper-50 hover:bg-graphite-900",
        ghost: "hover:bg-stone-100 text-carbon-950",
        ghostDark: "hover:bg-graphite-900 text-paper-50",
        destructive: "bg-danger text-white hover:bg-danger/90",
        link: "text-brand-ink underline-offset-4 hover:underline min-h-0",
      },
      size: {
        default: "h-11 px-4 py-2",
        sm: "h-10 px-3 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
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
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
