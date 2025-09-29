import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export const badgeVariants = cva(
  // base
  "inline-flex items-center font-medium transition-colors select-none focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 " +
    // 아이콘/점 크기 통일
    "[&_svg]:mr-1.5 [&_svg]:size-3.5 [&_.dot]:mr-1.5 [&_.dot]:size-1.5 [&_.dot]:rounded-full",
  {
    variants: {
      variant: {
        // Solid 계열
        default:
          "rounded-md border border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/90",
        secondary:
          "rounded-md border border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/90",
        destructive:
          "rounded-md border border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/90",

        // Outline/ghost
        outline:
          "rounded-md border border-border text-foreground hover:bg-accent",
        ghost:
          "rounded-md border border-transparent text-foreground hover:bg-accent",

        // Soft 계열(배경은 옅게, 텍스트는 계열색)
        soft:
          "rounded-md border border-transparent bg-primary/10 text-primary hover:bg-primary/15",
        success:
          "rounded-md border border-transparent bg-emerald-600 text-emerald-50 hover:bg-emerald-600/90",
        warning:
          "rounded-md border border-transparent bg-amber-500 text-amber-950 hover:bg-amber-500/90",
        info:
          "rounded-md border border-transparent bg-sky-600 text-sky-50 hover:bg-sky-600/90",

        // Soft 파생 (Semantic + 연한 톤)
        softSuccess:
          "rounded-md border border-emerald-200/50 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
        softWarning:
          "rounded-md border border-amber-200/50 bg-amber-50 text-amber-800 hover:bg-amber-100",
        softInfo:
          "rounded-md border border-sky-200/50 bg-sky-50 text-sky-700 hover:bg-sky-100",

        // Gradient fun
        gradient:
          "rounded-md border border-transparent bg-gradient-to-r from-primary to-primary/70 text-primary-foreground shadow hover:from-primary/90 hover:to-primary/80",
      },

      size: {
        xs: "px-2 py-0.5 text-[11px]",
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
      },

      radius: {
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "sm",
      radius: "md",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean
  /** 왼쪽에 작은 점(dot) 넣고 싶을 때 true */
  dot?: boolean
  /** 아이콘이 올 때 내부 간격을 조금 더 주고 싶으면 true */
  withIcon?: boolean
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, radius, asChild, dot, withIcon, ...props }, ref) => {
    const Comp = asChild ? Slot : "span"
    return (
      <Comp
        ref={ref}
        className={cn(
          badgeVariants({ variant, size, radius }),
          withIcon && "pl-2.5 pr-2",
          className
        )}
        {...props}
      >
        {dot && <span className="dot inline-block bg-current/70" />}
        {props.children}
      </Comp>
    )
  }
)
Badge.displayName = "Badge"
