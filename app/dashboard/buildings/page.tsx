"use client"
import { DashboardLayout } from "@/components/dashboard-layout"
import ProtectedRoute from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Building2, Users, Zap, Leaf } from "lucide-react"

const buildings = [
  {
    id: 1,
    nombre: "Bloque A - Aulas",
    pisos: 5,
    espacios: 25,
    consumo: 2400,
    consumoPromedio: 2000,
    ocupancia: 75,
    sensores: 45,
    ahorro: 240,
  },
  {
    id: 2,
    nombre: "Bloque B - Laboratorios",
    pisos: 3,
    espacios: 12,
    consumo: 1398,
    consumoPromedio: 1600,
    ocupancia: 60,
    sensores: 28,
    ahorro: 221,
  },
  {
    id: 3,
    nombre: "Bloque C - Administrativo",
    pisos: 4,
    espacios: 18,
    consumo: 1800,
    consumoPromedio: 1500,
    ocupancia: 80,
    sensores: 35,
    ahorro: 229,
  },
  {
    id: 4,
    nombre: "Bloque D - Centro de Cómputo",
    pisos: 2,
    espacios: 8,
    consumo: 900,
    consumoPromedio: 950,
    ocupancia: 45,
    sensores: 15,
    ahorro: 120,
  },
]

export default function BuildingsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Gestión de Edificios</h1>
            <p className="text-muted-foreground mt-1">Supervisa el rendimiento de cada bloque</p>
          </div>

          {/* Buildings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {buildings.map((building) => (
              <Card
                key={building.id}
                className="rounded-xl border border-border/50 hover:border-primary/50 transition-colors"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-primary" />
                        {building.nombre}
                      </CardTitle>
                      <CardDescription>
                        {building.pisos} pisos • {building.espacios} espacios
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" className="rounded-lg">
                      Ver
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Energy Consumption */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary" />
                        Consumo
                      </label>
                      <span className="text-sm text-muted-foreground">
                        {building.consumo} / {building.consumoPromedio} kWh
                      </span>
                    </div>
                    <Progress
                      value={(building.consumo / building.consumoPromedio) * 100}
                      className="h-2 rounded-full"
                    />
                    <p className="text-xs text-primary mt-1">
                      {Math.round((building.consumo / building.consumoPromedio - 1) * 100)}% vs promedio
                    </p>
                  </div>

                  {/* Occupancy */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary" />
                        Ocupancia
                      </label>
                      <span className="text-sm text-muted-foreground">{building.ocupancia}%</span>
                    </div>
                    <Progress value={building.ocupancia} className="h-2 rounded-full" />
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border/50">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{building.sensores}</p>
                      <p className="text-xs text-muted-foreground">Sensores</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary flex items-center justify-center gap-1">
                        <Leaf className="w-4 h-4" />
                        {building.ahorro}
                      </p>
                      <p className="text-xs text-muted-foreground">kWh Ahorrados</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">100%</p>
                      <p className="text-xs text-muted-foreground">Online</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
