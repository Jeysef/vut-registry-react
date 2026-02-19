import * as React from "react"
import { cn } from "@/lib/utils"

interface CalendarEvent {
  date: string
  title: string
  href?: string
}

interface CalendarListProps extends React.HTMLAttributes<HTMLElement> {
  events: CalendarEvent[]
  maxItems?: number
}

function CalendarList({
  className,
  events,
  maxItems,
  ...props
}: CalendarListProps) {
  const displayedEvents = maxItems ? events.slice(0, maxItems) : events

  return (
    <section
      data-slot="calendar-list"
      className={cn("space-y-0", className)}
      {...props}
    >
      {displayedEvents.map((event, index) => {
        const dateObj = new Date(event.date)
        const day = dateObj.getDate()
        const month = dateObj.toLocaleString("cs-CZ", { month: "short" })
        const year = dateObj.getFullYear()

        const Wrapper = event.href ? "a" : "div"

        return (
          <Wrapper
            key={index}
            href={event.href}
            className={cn(
              "flex items-center gap-4 py-3 border-b last:border-b-0 transition-colors",
              event.href && "hover:bg-muted/50 cursor-pointer"
            )}
          >
            <div className="flex-shrink-0 w-14 h-14 bg-muted flex flex-col items-center justify-center">
              <span className="text-xl font-bold">{day}</span>
              <span className="text-xs uppercase tracking-wide">{month}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold uppercase tracking-wide text-sm line-clamp-2">
                {event.title}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {day}. {month} {year}
              </p>
            </div>
          </Wrapper>
        )
      })}
    </section>
  )
}

export { CalendarList }
export type { CalendarListProps, CalendarEvent }
