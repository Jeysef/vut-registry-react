"use client"

import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarProvider } from "@/registry/vut/ui/sidebar"

export default function SidebarDefault() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>Title</SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>Link</SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}
