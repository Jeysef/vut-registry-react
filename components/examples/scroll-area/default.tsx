import { ScrollArea } from "@/registry/vut/ui/scroll-area"

export default function ScrollAreaDefault() {
  return (
    <ScrollArea className="h-[200px]">
      <div className="p-4">
        <p>Long content...</p>
        <p>More content...</p>
        <p>Even more content...</p>
      </div>
    </ScrollArea>
  )
}
