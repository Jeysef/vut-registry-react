import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/registry/vut/ui/item"
import { Button } from "@/registry/vut/ui/button"

export default function ItemDefault() {
  return (
    <Item>
      <ItemMedia variant="image">
        <div className="h-12 w-12 bg-muted" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Title</ItemTitle>
        <ItemDescription>Description text</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm">Action</Button>
      </ItemActions>
    </Item>
  )
}
