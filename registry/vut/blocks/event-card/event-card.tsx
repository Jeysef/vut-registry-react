import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/registry/vut/ui/badge"

interface EventCardProps {
  title: string
  date: string
  time?: string
  location?: string
  category?: string
  href?: string
  className?: string
}

function EventCard({
  className,
  title,
  date,
  time,
  location,
  category,
  href,
}: EventCardProps) {
  const dateObj = new Date(date)
  const day = dateObj.getDate()
  const month = dateObj.toLocaleString("cs-CZ", { month: "short" })

  return (
    <a
      data-slot="event-card"
      href={href}
      className={cn(
        "group flex gap-4 bg-card border p-4 transition-colors hover:border-primary",
        className
      )}
    >
      <div className="flex-shrink-0 w-16 h-16 bg-muted flex flex-col items-center justify-center">
        <span className="text-2xl font-bold">{day}</span>
        <span className="text-xs uppercase tracking-wide">{month}</span>
      </div>
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2">
          {category && (
            <Badge variant="default" size="sm">
              {category}
            </Badge>
          )}
        </div>
        <h3 className="font-bold uppercase tracking-wide line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="text-sm text-muted-foreground space-y-0.5">
          {time && <p>{time}</p>}
          {location && <p>{location}</p>}
        </div>
      </div>
    </a>
  )
}

export { EventCard }
export type { EventCardProps }
