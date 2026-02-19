import { NativeSelect, NativeSelectOption } from "@/registry/vut/ui/native-select"

export default function NativeSelectDefault() {
  return (
    <NativeSelect>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
    </NativeSelect>
  )
}
