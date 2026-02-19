"use client"

import { SplitterPanelGroup, SplitterPanel, SplitterHandle } from "@/registry/vut/ui/splitter"

export default function SplitterDefault() {
  return (
    <SplitterPanelGroup direction="horizontal">
      <SplitterPanel initialSize={30}>
        <div>Left Panel</div>
      </SplitterPanel>
      <SplitterHandle />
      <SplitterPanel initialSize={70}>
        <div>Right Panel</div>
      </SplitterPanel>
    </SplitterPanelGroup>
  )
}
