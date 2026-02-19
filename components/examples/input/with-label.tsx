import { Input } from "@/registry/vut/ui/input"
import { Label } from "@/registry/vut/ui/label"

export default function InputWithLabel() {
  return (
    <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="Email address" />
    </div>
  )
}
