import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { SensorCardProps } from "../types"

export default function SensorCard({
  title,
  value,
  unit,
  icon,
  trend = "neutral",
  status = "normal",
}: SensorCardProps) {
  const statusColors = {
    normal: "border-zinc-700/50 bg-zinc-900/50",
    warning: "border-yellow-500/30 bg-yellow-500/5 shadow-lg shadow-yellow-500/10",
    danger: "border-red-500/30 bg-red-500/5 shadow-lg shadow-red-500/10",
  }

  const trendIcons = {
    up: <TrendingUp className="h-4 w-4 text-emerald-500" />,
    down: <TrendingDown className="h-4 w-4 text-red-500" />,
    neutral: <Minus className="h-4 w-4 text-zinc-500" />,
  }

  return (
    <div
      className={`rounded-2xl border p-6 backdrop-blur-sm transition-all hover:border-zinc-600/50 ${statusColors[status]}`}
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-800 text-zinc-300">
          {icon}
        </div>
        {trendIcons[trend]}
      </div>

      <h3 className="mb-1 text-sm font-medium text-zinc-400">{title}</h3>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold text-white">{value}</p>
        <span className="text-sm text-zinc-500">{unit}</span>
      </div>

      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className={`h-full transition-all ${
            status === "danger" ? "bg-red-500" : status === "warning" ? "bg-yellow-500" : "bg-blue-500"
          }`}
          style={{ width: "65%" }}
        />
      </div>
    </div>
  )
}
