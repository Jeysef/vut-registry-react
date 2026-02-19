"use client"

import { Combobox, ComboboxInput, ComboboxItem, ComboboxTrigger, ComboboxContent, ComboboxList } from "@/registry/vut/ui/combobox"

export default function ComboboxDefault() {
  return (
    <Combobox value="apple" onValueChange={() => {}}>
      <ComboboxTrigger>
        <ComboboxInput placeholder="Select..." />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxList>
          <ComboboxItem value="apple">Apple</ComboboxItem>
          <ComboboxItem value="banana">Banana</ComboboxItem>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
