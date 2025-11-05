"use client"

import { useAuth } from "@/components/auth-provider"
import { DashboardLayout } from "@/components/dashboard-layout"
import ProtectedRoute from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Zap, TrendingDown, Leaf, Clock } from "lucide-react"

const energyData = [
  { hora: "00:00", consumo: 2.4, objetivo: 2.0 },
  { hora: "04:00", consumo: 1.8, objetivo: 1.5 },
  { hora: "08:00", consumo: 4.2, objetivo: 3.5 },
  { hora: "12:00", consumo: 5.8, objetivo: 5.0 },
  { hora: "16:00", consumo: 5.2, objetivo: 4.5 },
  { hora: "20:00", consumo: 4.5, objetivo: 4.0 },
  { hora: "23:59", consumo: 2.1, objetivo: 1.8 },
]

const buildingData = [
  { nombre: "Bloque A", consumo: 2400, ahorro: 240 },
  { nombre: "Bloque B", consumo: 1398, ahorro: 221 },
  { nombre: "Bloque C", consumo: 1800, ahorro: 229 },
  { nombre: "Bloque D", consumo: 3908, ahorro: 200 },
]

const pieData = [
  { name: "Iluminación", value: 35 },
  { name: "HVAC", value: 40 },
  { name: "Equipos", value: 20 },
  { name: "Otros", value: 5 },
]

const COLORS = ["#22C55E", "#3B82F6", "#10B981", "#F59E0B"]

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Bienvenido, {user?.name}</h1>
            <p className="text-muted-foreground mt-1">{user?.institution}</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="rounded-xl border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Consumo Actual</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold">4.2 kW</p>
                  <p className="text-xs text-muted-foreground mt-1">Hace 5 minutos</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Ahorro Hoy</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold">S/ 2,450</p>
                  <p className="text-xs text-primary mt-1">vs. día promedio</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <TrendingDown className="w-6 h-6 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">CO₂ Evitado</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold">156 kg</p>
                  <p className="text-xs text-muted-foreground mt-1">Este mes</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Tiempo de Uptime</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold">99.9%</p>
                  <p className="text-xs text-muted-foreground mt-1">Disponibilidad</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Energy Consumption Chart */}
            <Card className="lg:col-span-2 rounded-xl border border-border/50">
              <CardHeader>
                <CardTitle>Consumo de Energía</CardTitle>
                <CardDescription>Últimas 24 horas (kW)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={energyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis dataKey="hora" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--background)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="consumo" stroke="#22C55E" name="Consumo Real" strokeWidth={2} />
                    <Line
                      type="monotone"
                      dataKey="objetivo"
                      stroke="#3B82F6"
                      name="Objetivo"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Distribution Chart */}
            <Card className="rounded-xl border border-border/50">
              <CardHeader>
                <CardTitle>Distribución de Energía</CardTitle>
                <CardDescription>Por tipo de consumo</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Buildings Section */}
          <Card className="rounded-xl border border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Consumo por Bloque</CardTitle>
                <CardDescription>Comparativa de energía actual</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent">
                Ver todos
              </Button>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={buildingData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                  <XAxis dataKey="nombre" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="consumo" fill="#22C55E" name="Consumo (kWh)" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="ahorro" fill="#3B82F6" name="Ahorro (kWh)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
