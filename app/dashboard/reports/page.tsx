"use client"
import { DashboardLayout } from "@/components/dashboard-layout"
import ProtectedRoute from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Download, Calendar } from "lucide-react"

const monthlyData = [
  { mes: "Enero", consumo: 8400, ahorro: 840, co2: 280 },
  { mes: "Febrero", consumo: 7200, ahorro: 920, co2: 320 },
  { mes: "Marzo", consumo: 9100, ahorro: 1050, co2: 350 },
  { mes: "Abril", consumo: 6800, ahorro: 1180, co2: 380 },
  { mes: "Mayo", consumo: 7500, ahorro: 1220, co2: 410 },
  { mes: "Junio", consumo: 8200, ahorro: 1340, co2: 450 },
]

const reports = [
  {
    id: 1,
    titulo: "Reporte de Eficiencia Energética - Junio 2024",
    fecha: "30 de Junio, 2024",
    tipo: "Mensual",
    descargas: 342,
  },
  {
    id: 2,
    titulo: "Reporte Ambiental - Trimestral Q2 2024",
    fecha: "30 de Junio, 2024",
    tipo: "Trimestral",
    descargas: 128,
  },
  {
    id: 3,
    titulo: "Análisis Comparativo de Bloques - Mayo 2024",
    fecha: "31 de Mayo, 2024",
    tipo: "Análisis",
    descargas: 95,
  },
  {
    id: 4,
    titulo: "Reporte de Eficiencia Energética - Mayo 2024",
    fecha: "31 de Mayo, 2024",
    tipo: "Mensual",
    descargas: 287,
  },
]

export default function ReportsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Reportes</h1>
              <p className="text-muted-foreground mt-1">Análisis detallado de tu consumo energético</p>
            </div>
            <Button className="rounded-lg gap-2">
              <Calendar className="w-4 h-4" />
              Generar Nuevo Reporte
            </Button>
          </div>

          {/* Summary Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="rounded-xl border border-border/50">
              <CardHeader>
                <CardTitle>Consumo vs Ahorro</CardTitle>
                <CardDescription>Últimos 6 meses (kWh)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis dataKey="mes" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--background)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="consumo" fill="#3B82F6" name="Consumo" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="ahorro" fill="#22C55E" name="Ahorro" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-border/50">
              <CardHeader>
                <CardTitle>Reducción de CO₂</CardTitle>
                <CardDescription>Últimos 6 meses (kg equivalente)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis dataKey="mes" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--background)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="co2" stroke="#22C55E" name="CO₂ Reducido" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Reports */}
          <Card className="rounded-xl border border-border/50">
            <CardHeader>
              <CardTitle>Reportes Recientes</CardTitle>
              <CardDescription>Accede a tus reportes generados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-card/50 transition-colors"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold">{report.titulo}</h4>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span>{report.fecha}</span>
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                          {report.tipo}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">{report.descargas} descargas</span>
                      <Button variant="outline" size="sm" className="rounded-lg gap-2 bg-transparent">
                        <Download className="w-4 h-4" />
                        Descargar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
