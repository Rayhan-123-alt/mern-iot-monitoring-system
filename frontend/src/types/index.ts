import type React from "react"
export interface SensorData {
  temperature: number
  humidity: number
  gasLevel: number
  panicState: boolean
}

export interface SensorCardProps {
  title: string
  value: number | string
  unit: string
  icon: React.ReactNode
  trend?: "up" | "down" | "neutral"
  status?: "normal" | "warning" | "danger"
}

export interface PanicBadgeProps {
  isPanic: boolean
}

export interface GasIndicatorProps {
  gasLevel: number
}