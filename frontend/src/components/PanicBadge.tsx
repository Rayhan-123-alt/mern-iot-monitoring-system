import { AlertTriangle, CheckCircle } from "lucide-react"
import type { PanicBadgeProps } from "../types"

export default function PanicBadge({ isPanic }: PanicBadgeProps) {
  return (
    <div
      className={`flex items-center gap-2 rounded-xl border px-4 py-3 transition-all ${
        isPanic
          ? "border-red-500/30 bg-red-500/10 shadow-lg shadow-red-500/20"
          : "border-emerald-500/30 bg-emerald-500/10 shadow-lg shadow-emerald-500/20"
      }`}
    >
      {isPanic ? (
        <>
          <AlertTriangle className="h-5 w-5 animate-pulse text-red-500" />
          <div>
            <p className="text-sm font-semibold text-red-500">PANIC MODE</p>
            <p className="text-xs text-red-400">System alert triggered</p>
          </div>
        </>
      ) : (
        <>
          <CheckCircle className="h-5 w-5 text-emerald-500" />
          <div>
            <p className="text-sm font-semibold text-emerald-500">Normal Status</p>
            <p className="text-xs text-emerald-400">All systems operational</p>
          </div>
        </>
      )}
    </div>
  )
}
