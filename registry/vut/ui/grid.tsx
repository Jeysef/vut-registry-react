import * as React from "react"
import { cn } from "@/lib/utils"

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: number | { base?: number; sm?: number; md?: number; lg?: number; xl?: number }
  gap?: number | { base?: number; sm?: number; md?: number; lg?: number; xl?: number }
}

function Grid({
  className,
  cols = 1,
  gap = 4,
  children,
  ...props
}: GridProps) {
  const colsClass = typeof cols === "number" 
    ? `grid-cols-${cols}`
    : cn(
        cols.base !== undefined && `grid-cols-${cols.base}`,
        cols.sm !== undefined && `sm:grid-cols-${cols.sm}`,
        cols.md !== undefined && `md:grid-cols-${cols.md}`,
        cols.lg !== undefined && `lg:grid-cols-${cols.lg}`,
        cols.xl !== undefined && `xl:grid-cols-${cols.xl}`,
      )

  const gapClass = typeof gap === "number"
    ? `gap-${gap}`
    : cn(
        gap.base !== undefined && `gap-${gap.base}`,
        gap.sm !== undefined && `sm:gap-${gap.sm}`,
        gap.md !== undefined && `md:gap-${gap.md}`,
        gap.lg !== undefined && `lg:gap-${gap.lg}`,
        gap.xl !== undefined && `xl:gap-${gap.xl}`,
      )

  return (
    <div
      data-slot="grid"
      className={cn("grid", colsClass, gapClass, className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { Grid }
export type { GridProps }
