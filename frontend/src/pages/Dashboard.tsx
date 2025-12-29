import { Thermometer, Droplets } from "lucide-react"
import SensorCard from "../components/SensorCard"
import GasIndicator from "../components/GasIndicator"
import PanicBadge from "../components/PanicBadge"
import RealtimeChartContainer from "../components/RealtimeChartContainer"
import type { SensorData } from "../types"

interface DashboardProps {
  sensorData: SensorData
}

export default function Dashboard({ sensorData }: DashboardProps) {
  const { temperature, humidity, gasLevel, panicState } = sensorData

  // Determine temperature status
  const getTempStatus = (temp: number) => {
    if (temp > 35) return "danger"
    if (temp > 28) return "warning"
    return "normal"
  }

  // Determine humidity status
  const getHumidityStatus = (hum: number) => {
    if (hum > 80 || hum < 20) return "danger"
    if (hum > 70 || hum < 30) return "warning"
    return "normal"
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="mb-2 text-balance text-3xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-pretty text-zinc-400">
            Monitor your IoT devices in real-time with live sensor data and alerts
          </p>
        </div>

        {/* Panic Status Badge */}
        <div className="mb-6">
          <PanicBadge isPanic={panicState} />
        </div>

        {/* Sensor Cards Grid */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <SensorCard
            title="Temperature"
            value={temperature}
            unit="°C"
            icon={<Thermometer className="h-6 w-6" />}
            trend={temperature > 25 ? "up" : "down"}
            status={getTempStatus(temperature)}
          />

          <SensorCard
            title="Humidity"
            value={humidity}
            unit="%"
            icon={<Droplets className="h-6 w-6" />}
            trend={humidity > 50 ? "up" : "down"}
            status={getHumidityStatus(humidity)}
          />

          <GasIndicator gasLevel={gasLevel} />
        </div>

        {/* Real-time Chart Section */}
        <RealtimeChartContainer sensorData={sensorData} />

        {/* Stats Footer */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4 backdrop-blur-sm">
            <p className="text-xs text-zinc-500">Last Updated</p>
            <p className="mt-1 font-mono text-sm text-zinc-300">{new Date().toLocaleTimeString()}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4 backdrop-blur-sm">
            <p className="text-xs text-zinc-500">Active Sensors</p>
            <p className="mt-1 text-xl font-semibold text-white">3</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4 backdrop-blur-sm">
            <p className="text-xs text-zinc-500">System Status</p>
            <p className="mt-1 text-sm font-medium text-emerald-500">Online</p>
          </div>
        </div>
      </div>
    </div>
  )
}
