"use client"

import { ToggleGroup, ToggleGroupItem } from "@/registry/vut/ui/toggle-group"

export default function ToggleGroupSingle() {
  return (
    <ToggleGroup defaultValue={["center"]}>
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Center</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroup>
  )
}
