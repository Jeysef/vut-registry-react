"use client"

import { useState } from "react"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@/registry/vut/ui/menubar"

export default function MenubarDefault() {
  const [open, setOpen] = useState(false)
  return (
    <Menubar>
      <MenubarMenu open={open} onOpenChange={setOpen}>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New</MenubarItem>
          <MenubarItem>Open</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Exit</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
