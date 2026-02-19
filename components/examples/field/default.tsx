import { Field, FieldDescription, FieldLabel } from "@/registry/vut/ui/field"
import { Input } from "@/registry/vut/ui/input"

export default function FieldDefault() {
  return (
    <Field orientation="vertical">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" />
      <FieldDescription>We will never share your email.</FieldDescription>
    </Field>
  )
}
