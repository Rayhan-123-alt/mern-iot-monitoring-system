import { Wind } from "lucide-react"
import type { GasIndicatorProps } from "../types"

export default function GasIndicator({ gasLevel }: GasIndicatorProps) {
  const getStatus = (level: number) => {
    if (level > 70) return { label: "Critical", color: "red", status: "danger" }
    if (level > 40) return { label: "Warning", color: "yellow", status: "warning" }
    return { label: "Safe", color: "emerald", status: "normal" }
  }

  const { label, color, status } = getStatus(gasLevel)

  return (
    <div
      className={`rounded-2xl border p-6 backdrop-blur-sm transition-all hover:border-zinc-600/50 ${
        status === "danger"
          ? "border-red-500/30 bg-red-500/5 shadow-lg shadow-red-500/10"
          : status === "warning"
            ? "border-yellow-500/30 bg-yellow-500/5 shadow-lg shadow-yellow-500/10"
            : "border-zinc-700/50 bg-zinc-900/50"
      }`}
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-800 text-zinc-300">
          <Wind className="h-6 w-6" />
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            status === "danger"
              ? "bg-red-500/20 text-red-500"
              : status === "warning"
                ? "bg-yellow-500/20 text-yellow-500"
                : "bg-emerald-500/20 text-emerald-500"
          }`}
        >
          {label}
        </span>
      </div>

      <h3 className="mb-1 text-sm font-medium text-zinc-400">Gas Level</h3>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold text-white">{gasLevel}</p>
        <span className="text-sm text-zinc-500">ppm</span>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex justify-between text-xs text-zinc-500">
          <span>0</span>
          <span>100</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full transition-all ${
              status === "danger"
                ? "bg-gradient-to-r from-red-600 to-red-500"
                : status === "warning"
                  ? "bg-gradient-to-r from-yellow-600 to-yellow-500"
                  : "bg-gradient-to-r from-emerald-600 to-emerald-500"
            }`}
            style={{ width: `${gasLevel}%` }}
          />
        </div>
      </div>
    </div>
  )
}
