import { InputGroup, InputGroupButton, InputGroupInput } from "@/registry/vut/ui/input-group"
import { Button } from "@/registry/vut/ui/button"

export default function InputGroupWithButton() {
  return (
    <InputGroup>
      <InputGroupInput placeholder="Search" />
      <InputGroupButton>
        <Button>Search</Button>
      </InputGroupButton>
    </InputGroup>
  )
}
