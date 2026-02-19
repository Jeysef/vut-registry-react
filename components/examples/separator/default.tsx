import { Separator } from "@/registry/vut/ui/separator"

export default function SeparatorDefault() {
  return (
    <div className="space-y-2">
      <p>Content above</p>
      <Separator />
      <p>Content below</p>
    </div>
  )
}
