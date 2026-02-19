import * as React from "react"
import { cn } from "@/lib/utils"

interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "horizontal" | "vertical"
  gap?: number
  align?: "start" | "center" | "end" | "stretch"
  justify?: "start" | "center" | "end" | "between" | "around"
}

function Stack({
  className,
  direction = "vertical",
  gap = 4,
  align = "stretch",
  justify,
  children,
  ...props
}: StackProps) {
  const alignClass = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  }[align]

  const justifyClass = justify ? {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
    between: "justify-between",
    around: "justify-around",
  }[justify] : undefined

  return (
    <div
      data-slot="stack"
      data-direction={direction}
      className={cn(
        "flex",
        direction === "vertical" ? "flex-col" : "flex-row",
        `gap-${gap}`,
        alignClass,
        justifyClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { Stack }
export type { StackProps }
