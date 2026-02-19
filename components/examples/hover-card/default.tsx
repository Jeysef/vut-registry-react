"use client"

import { useState } from "react"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/vut/ui/hover-card"
import { Button } from "@/registry/vut/ui/button"

export default function HoverCardDefault() {
  const [open, setOpen] = useState(false)
  return (
    <HoverCard open={open} onOpenChange={setOpen}>
      <HoverCardTrigger>
        <Button variant="link">@username</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <p>User profile information here</p>
      </HoverCardContent>
    </HoverCard>
  )
}
