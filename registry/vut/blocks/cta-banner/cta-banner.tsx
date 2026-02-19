"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/vut/ui/button"
import { Container } from "@/registry/vut/blocks/container/container"
import { useFaculty } from "@/lib/vut-context"

interface CtaBannerProps extends React.HTMLAttributes<HTMLElement> {
  title: string
  description?: string
  action?: { label: string; href: string }
  variant?: "primary" | "muted"
}

function CtaBanner({
  className,
  title,
  description,
  action,
  variant = "primary",
  ...props
}: CtaBannerProps) {
  const { facultyConfig } = useFaculty()

  return (
    <section
      data-slot="cta-banner"
      className={cn("py-12", className)}
      style={variant === "primary" ? { backgroundColor: facultyConfig.color } : undefined}
      {...props}
    >
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className={cn(
              "text-2xl font-bold uppercase tracking-wide",
              variant === "primary" ? "text-white" : "text-foreground"
            )}>
              {title}
            </h2>
            {description && (
              <p className={cn(
                "mt-2",
                variant === "primary" ? "text-white/80" : "text-muted-foreground"
              )}>
                {description}
              </p>
            )}
          </div>
          {action && (
            <Button
              asChild
              variant={variant === "primary" ? "default" : "outline"}
              className={variant === "primary" ? "bg-white text-foreground hover:bg-white/90" : undefined}
            >
              <a href={action.href}>{action.label}</a>
            </Button>
          )}
        </div>
      </Container>
    </section>
  )
}

export { CtaBanner }
export type { CtaBannerProps }
