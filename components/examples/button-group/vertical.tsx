import { ButtonGroup } from "@/registry/vut/ui/button-group"
import { Button } from "@/registry/vut/ui/button"

export default function ButtonGroupVertical() {
  return (
    <ButtonGroup orientation="vertical">
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  )
}
