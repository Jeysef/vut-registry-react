import { Avatar, AvatarFallback, AvatarImage } from "@/registry/vut/ui/avatar"

export default function AvatarDefault() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  )
}
