import { Progress } from "@/registry/vut/ui/progress"

export default function ProgressWithLabel() {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-bold uppercase tracking-wide">
        <span>Progress</span>
        <span>60%</span>
      </div>
      <Progress value={60} />
    </div>
  )
}
