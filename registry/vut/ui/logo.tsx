"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"
import { FacultyId, getFaculty } from "@/lib/faculty-config"

interface LogoProps {
  faculty?: FacultyId
  className?: string
  size?: "sm" | "default" | "lg"
  showName?: boolean
}

const sizeClasses = {
  sm: {
    logo: "h-8",
    text: "text-xs",
  },
  default: {
    logo: "h-10",
    text: "text-sm",
  },
  lg: {
    logo: "h-12",
    text: "text-base",
  },
}

function Logo({ 
  faculty = "vut", 
  className, 
  size = "default",
  showName = false 
}: LogoProps) {
  const config = getFaculty(faculty)
  const sizes = sizeClasses[size]

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn("relative", sizes.logo)}>
        <Image
          src={config.logo}
          alt={config.name}
          width={160}
          height={40}
          className={cn("h-full w-auto object-contain", sizes.logo)}
          priority
        />
      </div>
      {showName && (
        <div className="flex flex-col">
          <span className={cn("font-bold uppercase tracking-wide", sizes.text)}>
            {config.abbr}
          </span>
          <span className="text-xs text-muted-foreground">
            {config.name}
          </span>
        </div>
      )}
    </div>
  )
}

export { Logo }
export type { LogoProps }
