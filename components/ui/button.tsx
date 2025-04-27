import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex font-sans  cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-[#E139D6] rounded-full text-white shadow-xs hover:bg-[#E139D6]/80",
        outline:
          "border bg-transparent hover:bg-[#E139D6] hover:text-white border-[#E139D6] rounded-full",
        secondary:
          "bg-[#400840] rounded-full text-white shadow-xs hover:bg-[#400840]/80",
        nav: "text-[#151411] rounded-full hover:bg-[#FFFFFF]/80",
        ghost: "hover:bg-[#F9EFF7]/80 text-black bg-[#F9EFF7] rounded-full",
        white:
          "bg-[#FFFFFF] rounded-full text-black shadow-xs hover:bg-[#FFFFFF]/80",
        "white-outline":
          "border bg-transparent text-black hover:bg-[#FFFFFF]/80 border-[#FFFFFF] rounded-full",
        black:
          "bg-[#000000] font-inter rounded-full text-white shadow-xs hover:bg-[#000000]/80",
        // link: "text-primary underline-offset-4 hover:underline",
        // destructive:
        // "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
      },
      size: {
        default: "h-9 p-6 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
