"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/vut/ui/dropdown-menu"
import { useFaculty, faculties, type FacultyId } from "@/lib/vut-context"

interface ThemeSwitcherProps extends React.HTMLAttributes<HTMLDivElement> {
  showLabel?: boolean
  variant?: "default" | "outline" | "ghost"
}

function ThemeSwitcher({
  className,
  showLabel = true,
  variant = "outline",
  ...props
}: ThemeSwitcherProps) {
  const { faculty, setFaculty, facultyConfig } = useFaculty()
  const [open, setOpen] = React.useState(false)

  const facultyList = Object.values(faculties)

  return (
    <div
      data-slot="theme-switcher"
      className={cn("inline-flex", className)}
      {...props}
    >
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 rounded-none select-none border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground h-9 px-4"
        >
          <span
            className="size-4"
            style={{ backgroundColor: facultyConfig.color }}
          />
          {showLabel && (
            <span className="uppercase">{facultyConfig.abbr}</span>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          {facultyList.map((f) => (
            <DropdownMenuItem
              key={f.id}
              onClick={() => setFaculty(f.id as FacultyId)}
              className="flex items-center gap-2"
            >
              <span
                className="size-4 shrink-0"
                style={{ backgroundColor: f.color }}
              />
              <span className="flex-1">{f.abbr}</span>
              <span className="text-muted-foreground text-xs">
                {f.nameEn}
              </span>
              {faculty === f.id && <Check className="size-4" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { ThemeSwitcher }
export type { ThemeSwitcherProps }
