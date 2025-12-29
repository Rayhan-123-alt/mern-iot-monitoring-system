import { Activity } from "lucide-react"

export default function Navbar() {
  return (
    <nav className="border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-white">IoT Monitor</h1>
              <p className="text-xs text-zinc-400">Real-time Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Placeholder for future buttons */}
            <div className="flex gap-2">
              <div className="h-9 w-20 rounded-lg border border-white/10 bg-white/5" />
              <div className="h-9 w-20 rounded-lg border border-white/10 bg-white/5" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
