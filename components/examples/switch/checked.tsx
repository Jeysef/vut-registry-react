import { Switch } from "@/registry/vut/ui/switch"
import { Label } from "@/registry/vut/ui/label"

export default function SwitchChecked() {
  return (
    <div className="flex items-center space-x-2">
      <Switch id="wifi" defaultChecked />
      <Label htmlFor="wifi">Wi-Fi</Label>
    </div>
  )
}
