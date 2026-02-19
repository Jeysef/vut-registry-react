import { Button } from "@/registry/vut/ui/button"

export default function ButtonSizes() {
  return (
    <div className="flex gap-2">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
    </div>
  )
}
