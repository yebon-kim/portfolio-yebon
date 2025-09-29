import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 will-change-transform active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // 기존
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",

        // ✨ 신규 커스텀
        gradient: "text-white shadow-lg bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90",
        soft: "bg-muted/60 text-foreground border border-border/50 hover:bg-muted",
        glass: "text-white border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/15",
        outlinePrimary: "border border-primary text-primary hover:bg-primary/10",
        pill: "rounded-full bg-primary text-primary-foreground shadow hover:bg-primary/90",
        elevated: "bg-background text-foreground shadow-lg hover:shadow-xl border border-border/60"
      },
      size: {
        default: "h-9 px-4 py-2 [&_svg]:size-4",
        sm: "h-8 rounded-md px-3 text-xs [&_svg]:size-3.5",
        lg: "h-11 rounded-md px-6 text-base font-semibold [&_svg]:size-5",
        xl: "h-12 rounded-lg px-8 text-base font-semibold [&_svg]:size-5",
        "2xl": "h-14 rounded-xl px-10 text-lg font-semibold [&_svg]:size-6",
        icon: "h-9 w-9 [&_svg]:size-4"
      },
      // 옵션: 테두리 강조(살짝 고급스러움)
      ring: {
        none: "",
        subtle: "ring-1 ring-black/5 dark:ring-white/10",
        strong: "ring-2 ring-black/10 dark:ring-white/20"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      ring: "none"
    },
    compoundVariants: [
      // glass는 둥글게 + 강한 링이 더 예쁨
      { variant: "glass", ring: "strong", className: "rounded-xl" },
      // gradient는 살짝 라운드 업
      { variant: "gradient", className: "rounded-xl" }
    ]
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ring, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, ring, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
