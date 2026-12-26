import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground font-semibold shadow-sm hover:bg-[#F26E3D]",
        destructive:
          "bg-destructive text-destructive-foreground font-semibold shadow-sm hover:bg-destructive/90",
        outline:
          "border border-border-strong bg-transparent text-foreground shadow-sm hover:bg-accent hover:border-muted-foreground",
        secondary:
          "border border-border-strong bg-card text-foreground shadow-sm hover:bg-accent",
        brass:
          "border border-brass/35 bg-brass/15 text-brass font-medium hover:bg-brass/25 hover:border-brass",
        ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
        link: "text-brass underline-offset-4 hover:underline",
        tertiary: "bg-transparent hover:bg-brass/15 text-brass",
      },
      size: {
        default: "min-h-10 px-4 py-2",
        sm: "min-h-9 rounded-sm px-3 text-xs",
        lg: "min-h-11 rounded-sm px-6",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
