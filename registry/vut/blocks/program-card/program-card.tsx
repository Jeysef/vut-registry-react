"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/vut/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/vut/ui/card"
import { useFaculty } from "@/lib/vut-context"

interface ProgramCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  faculty?: string
  level?: string
  language?: string
  href?: string
  actionLabel?: string
}

function ProgramCard({
  className,
  title,
  description,
  faculty,
  level,
  language,
  href,
  actionLabel = "Zjistit více",
  ...props
}: ProgramCardProps) {
  const { facultyConfig } = useFaculty()

  return (
    <Card
      data-slot="program-card"
      className={cn("flex flex-col", className)}
      {...props}
    >
      <CardHeader>
        {faculty && (
          <CardDescription className="uppercase text-xs tracking-wide">
            {faculty}
          </CardDescription>
        )}
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 space-y-2">
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-3">
            {description}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {level && (
            <span className="text-xs bg-muted px-2 py-1 uppercase">
              {level}
            </span>
          )}
          {language && (
            <span className="text-xs bg-muted px-2 py-1 uppercase">
              {language}
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          asChild
          variant="outline"
          className="w-full"
          style={{ borderColor: facultyConfig.color, color: facultyConfig.color }}
        >
          <a href={href}>
            {actionLabel}
            <ArrowRight className="size-4 ml-2" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}

export { ProgramCard }
export type { ProgramCardProps }
