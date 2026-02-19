"use client"

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/vut/ui/tooltip"
import { Button } from "@/registry/vut/ui/button"

export default function TooltipDefault() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <Button variant="outline">Hover</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Add to library</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
