import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from "@/registry/vut/ui/empty"
import { InboxIcon } from "lucide-react"

export default function EmptyDefault() {
  return (
    <Empty>
      <EmptyMedia variant="icon">
        <InboxIcon className="h-10 w-10" />
      </EmptyMedia>
      <EmptyTitle>No results found</EmptyTitle>
      <EmptyDescription>Try adjusting your search</EmptyDescription>
    </Empty>
  )
}
