import { Label } from "@/registry/vut/ui/label"
import { Input } from "@/registry/vut/ui/input"

export default function LabelDefault() {
  return (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  )
}
