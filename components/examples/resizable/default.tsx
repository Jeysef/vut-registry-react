import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/registry/vut/ui/resizable"

export default function ResizableDefault() {
  return (
    <ResizablePanelGroup>
      <ResizablePanel defaultSize={20}>
        <div>Sidebar</div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={80}>
        <div>Content</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
