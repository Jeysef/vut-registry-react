import { Checkbox } from "@/registry/vut/ui/checkbox"
import { Label } from "@/registry/vut/ui/label"

export default function CheckboxDefault() {
  return (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms</Label>
    </div>
  )
}
