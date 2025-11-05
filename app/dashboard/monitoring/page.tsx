"use client"
import { DashboardLayout } from "@/components/dashboard-layout"
import ProtectedRoute from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { AlertCircle, Zap, Thermometer, Wind, Wifi } from "lucide-react"

const realtimeData = [
  { time: "14:00", temp: 22, humidity: 45, co2: 420 },
  { time: "14:05", temp: 22.1, humidity: 44, co2: 425 },
  { time: "14:10", temp: 22.2, humidity: 43, co2: 430 },
  { time: "14:15", temp: 22.3, humidity: 42, co2: 428 },
  { time: "14:20", temp: 22.4, humidity: 41, co2: 432 },
  { time: "14:25", temp: 22.5, humidity: 40, co2: 429 },
]

const deviceStatus = [
  { id: "Aula 101", status: "activo", temperatura: 22.5, ocupancia: true, consumo: 1.2 },
  { id: "Aula 102", status: "inactivo", temperatura: 18.1, ocupancia: false, consumo: 0.1 },
  { id: "Lab 201", status: "activo", temperatura: 21.8, ocupancia: true, consumo: 2.4 },
  { id: "Lab 202", status: "advertencia", temperatura: 24.2, ocupancia: true, consumo: 1.8 },
  { id: "Oficina 301", status: "inactivo", temperatura: 19.2, ocupancia: false, consumo: 0.2 },
  { id: "Cafetería", status: "activo", temperatura: 23.0, ocupancia: true, consumo: 3.1 },
]

export default function MonitoringPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Monitoreo en Tiempo Real</h1>
            <p className="text-muted-foreground mt-1">Supervisa el consumo y las condiciones de tus espacios</p>
          </div>

          {/* Alert */}
          <div className="p-4 border border-amber-500/30 bg-amber-500/5 rounded-xl flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-amber-900 dark:text-amber-200">Atención requerida</p>
              <p className="text-sm text-amber-800/70 dark:text-amber-200/70">
                Lab 202 tiene una temperatura elevada. Se recomienda revisar el sistema de aire acondicionado.
              </p>
            </div>
            <Button variant="outline" size="sm" className="rounded-lg bg-transparent">
              Revisar
            </Button>
          </div>

          {/* Environmental Data */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="rounded-xl border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Thermometer className="w-4 h-4" />
                  Temperatura Promedio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">22.2°C</p>
                <p className="text-xs text-muted-foreground mt-1">Rango óptimo: 21-23°C</p>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Wind className="w-4 h-4" />
                  Humedad Promedio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">42%</p>
                <p className="text-xs text-muted-foreground mt-1">Rango óptimo: 40-60%</p>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Wifi className="w-4 h-4" />
                  Dispositivos Conectados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">24/24</p>
                <p className="text-xs text-primary mt-1">100% disponible</p>
              </CardContent>
            </Card>
          </div>

          {/* Real-time Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="rounded-xl border border-border/50">
              <CardHeader>
                <CardTitle>Temperatura y Humedad</CardTitle>
                <CardDescription>Últimos 30 minutos</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={realtimeData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis dataKey="time" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--background)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                      }}
                    />
                    <Area type="monotone" dataKey="temp" fill="#22C55E" stroke="#22C55E" name="Temp (°C)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-border/50">
              <CardHeader>
                <CardTitle>Niveles de CO₂</CardTitle>
                <CardDescription>Últimos 30 minutos (ppm)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={realtimeData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis dataKey="time" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--background)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                      }}
                    />
                    <Line type="monotone" dataKey="co2" stroke="#3B82F6" name="CO₂ (ppm)" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Device Status */}
          <Card className="rounded-xl border border-border/50">
            <CardHeader>
              <CardTitle>Estado de Espacios</CardTitle>
              <CardDescription>Información en tiempo real de cada sala</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {deviceStatus.map((device) => {
                  const statusColors = {
                    activo: "bg-primary/20 text-primary border-primary/30",
                    inactivo: "bg-muted text-muted-foreground border-border",
                    advertencia: "bg-amber-500/20 text-amber-700 dark:text-amber-200 border-amber-500/30",
                  }

                  return (
                    <div
                      key={device.id}
                      className="p-4 border border-border/50 rounded-lg hover:bg-card/50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h4 className="font-semibold">{device.id}</h4>
                            <Badge
                              className={`rounded-full ${statusColors[device.status as keyof typeof statusColors]}`}
                            >
                              {device.status === "activo"
                                ? "Activo"
                                : device.status === "inactivo"
                                  ? "Inactivo"
                                  : "Advertencia"}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-4 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Thermometer className="w-4 h-4" />
                              <span>{device.temperatura}°C</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Zap className="w-4 h-4" />
                              <span>{device.consumo} kW</span>
                            </div>
                            <div>{device.ocupancia ? "Ocupado" : "Vacío"}</div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="rounded-lg">
                          Ver detalles
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
