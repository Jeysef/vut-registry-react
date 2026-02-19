"use client"

import { Command, CommandInput, CommandList, CommandGroup, CommandItem } from "@/registry/vut/ui/command"

export default function CommandDefault() {
  return (
    <Command>
      <CommandInput placeholder="Search..." />
      <CommandList>
        <CommandGroup heading="Actions">
          <CommandItem>New File</CommandItem>
          <CommandItem>Open File</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
