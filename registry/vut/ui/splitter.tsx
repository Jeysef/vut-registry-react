"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface SplitterPanelGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "horizontal" | "vertical"
}

function SplitterPanelGroup({
  className,
  direction = "horizontal",
  children,
  ...props
}: SplitterPanelGroupProps) {
  return (
    <div
      data-slot="splitter-panel-group"
      data-direction={direction}
      className={cn(
        "flex h-full w-full",
        direction === "vertical" ? "flex-col" : "flex-row",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

interface SplitterPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  initialSize?: number
  minSize?: number
  maxSize?: number
}

function SplitterPanel({
  className,
  initialSize = 50,
  children,
  ...props
}: SplitterPanelProps) {
  return (
    <div
      data-slot="splitter-panel"
      style={{
        width: `${initialSize}%`,
        flexShrink: 0,
      }}
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  )
}

function SplitterHandle({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const handleRef = React.useRef<HTMLDivElement>(null)

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    const container = handleRef.current?.closest("[data-slot='splitter-panel-group']") as HTMLElement | null
    if (container) {
      const direction = container.dataset.direction as "horizontal" | "vertical"
      const isVertical = direction === "vertical"
      
      const handleMove = (moveEvent: MouseEvent) => {
        const rect = container.getBoundingClientRect()
        let newSize: number
        if (isVertical) {
          newSize = ((moveEvent.clientY - rect.top) / rect.height) * 100
        } else {
          newSize = ((moveEvent.clientX - rect.left) / rect.width) * 100
        }
        const panel = container.children[0] as HTMLElement
        if (panel) {
          panel.style[isVertical ? "height" : "width"] = `${Math.min(Math.max(newSize, 10), 90)}%`
        }
      }
      
      const handleUp = () => {
        document.removeEventListener("mousemove", handleMove)
        document.removeEventListener("mouseup", handleUp)
      }
      
      document.addEventListener("mousemove", handleMove)
      document.addEventListener("mouseup", handleUp)
    }
  }

  return (
    <div
      ref={handleRef}
      data-slot="splitter-handle"
      className={cn(
        "bg-border hover:bg-primary/50 transition-colors cursor-col-resize flex-shrink-0",
        "data-[direction=horizontal]:w-1 data-[direction=horizontal]:cursor-col-resize",
        "data-[direction=vertical]:h-1 data-[direction=vertical]:cursor-row-resize",
        className
      )}
      onMouseDown={handleMouseDown}
      {...props}
    />
  )
}

export { SplitterPanelGroup, SplitterPanel, SplitterHandle }
