import { Toaster } from "@/registry/vut/ui/sonner"
import { Button } from "@/registry/vut/ui/button"
import { toast } from "sonner"

export default function SonnerDefault() {
  return (
    <>
      <Toaster />
      <Button onClick={() => toast("Event created")}>
        Show Toast
      </Button>
    </>
  )
}
