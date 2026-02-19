import { Stack } from "@/registry/vut/ui/stack"

export default function StackVertical() {
  return (
    <Stack direction="vertical" gap={4}>
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
    </Stack>
  )
}
