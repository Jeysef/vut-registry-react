import { Stack } from "@/registry/vut/ui/stack"
import { Button } from "@/registry/vut/ui/button"

export default function StackHorizontal() {
  return (
    <Stack direction="horizontal" gap={4}>
      <Button>Button 1</Button>
      <Button>Button 2</Button>
    </Stack>
  )
}
