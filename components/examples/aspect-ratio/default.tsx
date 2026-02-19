import { AspectRatio } from "@/registry/vut/ui/aspect-ratio"

export default function AspectRatioDefault() {
  return (
    <AspectRatio ratio={16 / 9} className="bg-muted">
      <div className="w-full h-full bg-muted flex items-center justify-center">
        16:9
      </div>
    </AspectRatio>
  )
}
