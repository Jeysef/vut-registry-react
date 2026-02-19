"use client"

import * as React from "react"
import { examplesRegistry } from "@/lib/examples-registry"
import { cn } from "@/lib/utils"

interface ComponentPreviewProps {
  componentSlug: string
  exampleId: string
  className?: string
}

function PreviewLoading() {
  return (
    <div className="flex items-center justify-center p-8 min-h-[200px]">
      <div className="text-muted-foreground font-bold uppercase tracking-wide text-sm">
        Loading preview...
      </div>
    </div>
  )
}

function PreviewNotFound({ componentSlug, exampleId }: { componentSlug: string; exampleId: string }) {
  return (
    <div className="border-2 border-border bg-background p-8 min-h-[200px] flex items-center justify-center">
      <div className="text-center space-y-2">
        <p className="text-muted-foreground font-bold uppercase tracking-wide text-sm">
          Preview not found
        </p>
        <p className="text-xs text-muted-foreground">
          Component: {componentSlug}, Example: {exampleId}
        </p>
      </div>
    </div>
  )
}

export function ComponentPreview({
  componentSlug,
  exampleId,
  className,
}: ComponentPreviewProps) {
  const Example = examplesRegistry[componentSlug]?.[exampleId]

  if (!Example) {
    return <PreviewNotFound componentSlug={componentSlug} exampleId={exampleId} />
  }

  return (
    <div className={cn("border-2 border-border bg-background p-8 min-h-[200px] flex items-center justify-center", className)}>
      <React.Suspense fallback={<PreviewLoading />}>
        <Example />
      </React.Suspense>
    </div>
  )
}
