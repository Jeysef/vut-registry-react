import { Textarea } from "@/registry/vut/ui/textarea"
import { Label } from "@/registry/vut/ui/label"

export default function TextareaWithLabel() {
  return (
    <div className="space-y-2">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Enter your message" />
    </div>
  )
}
