"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Container } from "@/registry/vut/blocks/container/container"
import { useFaculty } from "@/lib/vut-context"

interface Stat {
  value: string
  label: string
}

interface StatisticsBarProps extends React.HTMLAttributes<HTMLElement> {
  stats: Stat[]
  variant?: "default" | "primary"
}

function StatisticsBar({
  className,
  stats,
  variant = "primary",
  ...props
}: StatisticsBarProps) {
  const { facultyConfig } = useFaculty()

  return (
    <section
      data-slot="statistics-bar"
      className={cn("py-8", className)}
      style={variant === "primary" ? { backgroundColor: facultyConfig.color } : undefined}
      {...props}
    >
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={cn(
                "text-4xl md:text-5xl font-bold",
                variant === "primary" ? "text-white" : "text-foreground"
              )}>
                {stat.value}
              </div>
              <div className={cn(
                "text-sm uppercase tracking-wide mt-1",
                variant === "primary" ? "text-white/80" : "text-muted-foreground"
              )}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export { StatisticsBar }
export type { StatisticsBarProps, Stat }
