import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/registry/vut/ui/badge"

interface NewsCardProps {
  title: string
  excerpt?: string
  date?: string
  image?: string
  imageAlt?: string
  category?: string
  href?: string
  className?: string
}

function NewsCard({
  className,
  title,
  excerpt,
  date,
  image,
  imageAlt,
  category,
  href,
}: NewsCardProps) {
  return (
    <a
      data-slot="news-card"
      href={href}
      className={cn(
        "group block bg-card border transition-colors hover:border-primary",
        className
      )}
    >
      {image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={imageAlt ?? ""}
            className="size-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          {category && (
            <Badge variant="default" size="sm">
              {category}
            </Badge>
          )}
          {date && (
            <span className="text-xs text-muted-foreground">{date}</span>
          )}
        </div>
        <h3 className="font-bold uppercase tracking-wide line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        {excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {excerpt}
          </p>
        )}
      </div>
    </a>
  )
}

export { NewsCard }
export type { NewsCardProps }
