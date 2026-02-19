import { Grid } from "@/registry/vut/ui/grid"

export default function GridDefault() {
  return (
    <Grid cols={3} gap={4}>
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
    </Grid>
  )
}
