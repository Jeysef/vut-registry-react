import { Checkbox } from "@/registry/vut/ui/checkbox"
import { Label } from "@/registry/vut/ui/label"

export default function CheckboxChecked() {
  return (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms2" defaultChecked />
      <Label htmlFor="terms2">Already accepted</Label>
    </div>
  )
}
