"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/vut/ui/button"
import { Container } from "@/registry/vut/blocks/container/container"
import { useFaculty } from "@/lib/vut-context"

interface HeroBannerProps extends React.HTMLAttributes<HTMLElement> {
  title: string
  subtitle?: string
  description?: string
  image?: string
  imageAlt?: string
  primaryAction?: { label: string; href: string }
  secondaryAction?: { label: string; href: string }
  overlayPosition?: "left" | "right" | "center"
}

function HeroBanner({
  className,
  title,
  subtitle,
  description,
  image,
  imageAlt,
  primaryAction,
  secondaryAction,
  overlayPosition = "left",
  ...props
}: HeroBannerProps) {
  const { facultyConfig } = useFaculty()

  return (
    <section
      data-slot="hero-banner"
      className={cn("relative min-h-[400px] md:min-h-[500px]", className)}
      {...props}
    >
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={imageAlt ?? ""}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      <Container className="relative h-full min-h-[400px] md:min-h-[500px] flex items-center">
        <div
          className={cn(
            "max-w-lg p-6 md:p-8",
            overlayPosition === "left" && "mr-auto",
            overlayPosition === "right" && "ml-auto text-right",
            overlayPosition === "center" && "mx-auto text-center"
          )}
          style={{ backgroundColor: facultyConfig.color }}
        >
          {subtitle && (
            <p className="text-sm font-bold uppercase tracking-wide text-white/80 mb-2">
              {subtitle}
            </p>
          )}
          <h1 className="text-2xl md:text-4xl font-bold uppercase tracking-wide text-white mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-white/90 mb-6">{description}</p>
          )}
          {(primaryAction || secondaryAction) && (
            <div className={cn(
              "flex gap-3",
              overlayPosition === "center" && "justify-center"
            )}>
              {primaryAction && (
                <Button
                  asChild
                  variant="default"
                  className="bg-white text-foreground hover:bg-white/90"
                >
                  <a href={primaryAction.href}>{primaryAction.label}</a>
                </Button>
              )}
              {secondaryAction && (
                <Button
                  asChild
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-foreground"
                >
                  <a href={secondaryAction.href}>{secondaryAction.label}</a>
                </Button>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

export { HeroBanner }
export type { HeroBannerProps }
