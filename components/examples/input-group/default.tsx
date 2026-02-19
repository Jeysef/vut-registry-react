import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/vut/ui/input-group"

export default function InputGroupDefault() {
  return (
    <InputGroup>
      <InputGroupAddon>@</InputGroupAddon>
      <InputGroupInput placeholder="username" />
      <InputGroupAddon>.com</InputGroupAddon>
    </InputGroup>
  )
}
