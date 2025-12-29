import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { useEffect, useState } from "react"
import type { SensorData } from "../types"

interface Props {
  sensorData: SensorData
}

export default function RealtimeChart({ sensorData }: Props) {
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    setData((prev) => {
      const newData = [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          temperature: sensorData.temperature,
          humidity: sensorData.humidity,
          gas: sensorData.gasLevel,
        },
      ]

      // limit 30 points biar ringan
      return newData.slice(-30)
    })
  }, [sensorData])

  return (
    <div className="rounded-2xl border border-zinc-700/50 bg-zinc-900/50 p-6">
      <h2 className="mb-4 text-lg font-semibold text-white">
        Real-time Monitoring
      </h2>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="time" hide />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#3b82f6"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="humidity"
              stroke="#06b6d4"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="gas"
              stroke="#eab308"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
