import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background",
  {
    variants: {
      variant: {
        default:
          "bg-blue-600 text-white shadow-lg shadow-blue-950/35 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-950/45",
        secondary:
          "border border-white/10 bg-white/[0.04] text-slate-100 hover:bg-white/[0.08]",
        outline:
          "border border-slate-800 bg-slate-950/70 text-slate-100 backdrop-blur hover:border-slate-700 hover:bg-slate-900 hover:text-white",
        ghost: "text-slate-300 hover:bg-white/[0.05] hover:text-white",
        destructive:
          "bg-rose-600 text-white shadow-lg shadow-rose-950/25 hover:-translate-y-0.5 hover:bg-rose-500"
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "h-11 w-11 rounded-xl"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
