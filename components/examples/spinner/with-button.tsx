import { Spinner } from "@/registry/vut/ui/spinner"
import { Button } from "@/registry/vut/ui/button"

export default function SpinnerWithButton() {
  return (
    <Button disabled>
      <Spinner className="mr-2 size-4" />
      Loading
    </Button>
  )
}
