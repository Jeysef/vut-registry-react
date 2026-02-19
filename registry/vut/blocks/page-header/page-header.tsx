"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Container } from "@/registry/vut/blocks/container/container"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/vut/ui/breadcrumb"
import { useFaculty } from "@/lib/vut-context"

interface PageHeaderProps extends React.HTMLAttributes<HTMLElement> {
  title: string
  description?: string
  breadcrumbs?: { label: string; href?: string }[]
  actions?: React.ReactNode
  variant?: "default" | "primary"
}

function PageHeader({
  className,
  title,
  description,
  breadcrumbs,
  actions,
  variant = "primary",
  ...props
}: PageHeaderProps) {
  const { facultyConfig } = useFaculty()

  return (
    <header
      data-slot="page-header"
      className={cn(
        "py-8",
        variant === "primary" && "text-white",
        className
      )}
      style={variant === "primary" ? { backgroundColor: facultyConfig.color } : undefined}
      {...props}
    >
      <Container>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  <BreadcrumbItem>
                    {crumb.href ? (
                      <BreadcrumbLink
                        href={crumb.href}
                        className={variant === "primary" ? "text-white/70 hover:text-white" : undefined}
                      >
                        {crumb.label}
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage className={variant === "primary" ? "text-white" : undefined}>
                        {crumb.label}
                      </BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                  {index < breadcrumbs.length - 1 && (
                    <BreadcrumbSeparator className={variant === "primary" ? "text-white/50" : undefined} />
                  )}
                </React.Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
        )}

        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold uppercase tracking-wide md:text-4xl">
              {title}
            </h1>
            {description && (
              <p className={cn(
                "text-lg",
                variant === "primary" ? "text-white/80" : "text-muted-foreground"
              )}>
                {description}
              </p>
            )}
          </div>

          {actions && (
            <div className="flex items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      </Container>
    </header>
  )
}

export { PageHeader }
export type { PageHeaderProps }
