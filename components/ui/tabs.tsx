import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

type Variant =
  | "underline"
  | "underlineThin"
  | "underlineRounded"
  | "pill"
  | "segmented"
  | "glass"
  | "neon";

type Size = "sm" | "md" | "lg";

interface TabsListProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> {
  variant?: Variant;
  fullWidth?: boolean;
}
interface TabsTriggerProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

/* sizes */
const sizeClasses: Record<Size, string> = {
  sm: "px-2.5 py-1.5 text-xs",
  md: "px-3.5 py-2 text-sm",
  lg: "px-4 py-2.5 text-base",
};

/* list container */
const listClassesByVariant: Record<Variant, string> = {
  underline:       "inline-flex items-center gap-2 w-full",
  underlineThin:   "inline-flex items-center gap-2 w-full border-b border-gray-200",
  underlineRounded:"inline-flex items-center gap-2 w-full border-b border-gray-200",
  pill:            "inline-flex items-center gap-2",
  segmented:       "inline-flex items-center gap-1 rounded-lg bg-[rgb(var(--accent))] p-1",
  glass:           "inline-flex items-center gap-1 rounded-2xl border border-white/30 bg-white/20 backdrop-blur-md p-1 shadow-sm",
  neon:            "inline-flex items-center gap-2",
};

/* trigger base (공통) */
const triggerBase =
  "inline-flex items-center font-medium " +
  "data-[state=active]:font-semibold data-[state=inactive]:text-muted-foreground " +
  "transition-[color,transform,filter] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--point))] focus-visible:ring-offset-2 ring-offset-background " +
  "disabled:pointer-events-none disabled:opacity-50";

/* variant triggers */
const triggerByVariant: Record<Variant, string> = {
  // underline (animated underline)
  underline: cn(
    "relative -mb-[1px] hover:text-foreground rounded-none",
    "after:absolute after:inset-x-1 after:-bottom-px after:h-[2px] after:bg-[rgb(var(--point))] after:rounded-full",
    "after:scale-x-0 after:transition-transform after:duration-200",
    "hover:after:scale-x-100",
    "data-[state=active]:text-foreground data-[state=active]:after:scale-x-100",
    // 비활성 색 규칙을 항상 마지막에 두기
    "data-[state=inactive]:!text-muted-foreground"
  ),

  // thinner underline (1px)
  underlineThin: cn(
    "relative -mb-[1px] hover:text-foreground rounded-none",
    "after:absolute after:inset-x-1 after:-bottom-px after:h-px after:bg-[rgb(var(--point))]",
    "after:scale-x-0 after:transition-transform after:duration-200",
    "hover:after:scale-x-100",
    "data-[state=active]:text-foreground data-[state=active]:after:scale-x-100",
    "data-[state=inactive]:!text-muted-foreground"
  ),

  // rounded underline (2px, pill-ish)
  underlineRounded: cn(
    "relative -mb-[1px] hover:text-foreground rounded-none",
    "after:absolute after:left-2 after:right-2 after:-bottom-px after:h-[2px] after:bg-[rgb(var(--point))] after:rounded-full",
    "after:scale-x-0 after:transition-transform after:duration-200",
    "hover:after:scale-x-100",
    "data-[state=active]:text-foreground data-[state=active]:after:scale-x-100",
    "data-[state=inactive]:!text-muted-foreground"
  ),

  // pill
  pill: cn(
    "rounded-full hover:bg-[rgb(var(--accent))] hover:text-foreground",
    "data-[state=active]:bg-[rgba(var(--point),0.12)] data-[state=active]:text-[rgb(var(--point))]"
  ),

  // segmented
  segmented: cn(
    "rounded-md hover:text-foreground",
    "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
  ),

  // glass
  glass: cn(
    "rounded-xl hover:text-foreground",
    "hover:bg-white/30",
    "data-[state=active]:bg-white/50 data-[state=active]:text-foreground data-[state=active]:shadow-sm",
    "border border-white/40",
    "data-[state=inactive]:!text-muted-foreground"
  ),

  // neon
  neon: cn(
    "rounded-md hover:text-[rgb(var(--point))]",
    "data-[state=active]:text-[rgb(var(--point))] data-[state=active]:drop-shadow-[0_0_10px_rgba(var(--point),0.65)]",
    "data-[state=inactive]:!text-muted-foreground"
  ),
};

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  TabsListProps
>(({ className, variant = "underline", fullWidth, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(listClassesByVariant[variant], fullWidth && "w-full", className)}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(({ className, variant = "underline", size = "md", fullWidth, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      triggerBase,
      sizeClasses[size],
      triggerByVariant[variant],
      fullWidth && "flex-1 justify-center",
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--point))] focus-visible:ring-offset-2 ring-offset-background",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
