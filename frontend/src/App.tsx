import { useEffect, useState } from "react"
import Dashboard from "./pages/Dashboard"
import { socket } from "./services/socket"
import type { SensorData } from "./types"

const defaultData: SensorData = {
  deviceId: "SIM-ESP32-001",
  temperature: 0,
  humidity: 0,
  gasLevel: 0,
  panicState: false,
}

export default function App() {
  const [sensorData, setSensorData] = useState<SensorData>(defaultData)

  useEffect(() => {
    // listen realtime
    socket.on("iot-data", (data: any) => {
      setSensorData({
        deviceId: data.deviceId,
        temperature: data.temperature,
        humidity: data.humidity,
        gasLevel: data.gas,
        panicState: data.panic,
      })
    })

    return () => {
      socket.off("iot-data")
    }
  }, [])

  return <Dashboard sensorData={sensorData} />
}
