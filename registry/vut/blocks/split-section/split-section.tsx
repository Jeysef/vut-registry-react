"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/vut/ui/button"
import { Container } from "@/registry/vut/blocks/container/container"
import { useFaculty } from "@/lib/vut-context"

interface SplitSectionProps extends React.HTMLAttributes<HTMLElement> {
  leftContent: {
    title: string
    description?: string
    action?: { label: string; href: string }
  }
  rightContent: {
    title: string
    description?: string
    action?: { label: string; href: string }
  }
  rightVariant?: "primary" | "secondary"
}

function SplitSection({
  className,
  leftContent,
  rightContent,
  rightVariant = "primary",
  ...props
}: SplitSectionProps) {
  const { facultyConfig } = useFaculty()

  return (
    <section
      data-slot="split-section"
      className={cn("grid md:grid-cols-2", className)}
      {...props}
    >
      <div className="p-8 md:p-12 lg:p-16 bg-background">
        <h2 className="text-2xl font-bold uppercase tracking-wide mb-4">
          {leftContent.title}
        </h2>
        {leftContent.description && (
          <p className="text-muted-foreground mb-6">
            {leftContent.description}
          </p>
        )}
        {leftContent.action && (
          <Button
            asChild
            variant="outline"
            className="border-current"
            style={{ borderColor: facultyConfig.color, color: facultyConfig.color }}
          >
            <a href={leftContent.action.href}>{leftContent.action.label}</a>
          </Button>
        )}
      </div>

      <div
        className="p-8 md:p-12 lg:p-16 text-white"
        style={rightVariant === "primary" ? { backgroundColor: facultyConfig.color } : { backgroundColor: "#1a1a1a" }}
      >
        <h2 className="text-2xl font-bold uppercase tracking-wide mb-4">
          {rightContent.title}
        </h2>
        {rightContent.description && (
          <p className="text-white/80 mb-6">
            {rightContent.description}
          </p>
        )}
        {rightContent.action && (
          <Button
            asChild
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-foreground"
          >
            <a href={rightContent.action.href}>{rightContent.action.label}</a>
          </Button>
        )}
      </div>
    </section>
  )
}

export { SplitSection }
export type { SplitSectionProps }
