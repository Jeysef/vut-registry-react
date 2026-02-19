import type { ChartConfig } from "@/registry/vut/ui/chart"
import { ChartContainer } from "@/registry/vut/ui/chart"
import { Line, LineChart, XAxis, YAxis } from "recharts"

const chartData = [
  { month: "Jan", desktop: 186 },
  { month: "Feb", desktop: 305 },
  { month: "Mar", desktop: 237 },
  { month: "Apr", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "Jun", desktop: 214 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export default function ChartDefault() {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <LineChart data={chartData}>
        <XAxis dataKey="month" tickLine={false} tickFormatter={(value) => value.slice(0, 3)} />
        <YAxis tickLine={false} tickFormatter={(value) => `${value}`} />
        <Line dataKey="desktop" stroke="var(--color-desktop)" strokeWidth={2} />
      </LineChart>
    </ChartContainer>
  )
}
