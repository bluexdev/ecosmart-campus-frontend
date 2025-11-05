"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import ProtectedRoute from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Bell, Lock, Eye, AlertCircle, Download } from "lucide-react"

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<"notifications" | "privacy" | "security" | "data">("notifications")
  const [notifications, setNotifications] = useState({
    email: true,
    alerts: true,
    reports: false,
    updates: true,
  })

  const [privacy, setPrivacy] = useState({
    publicProfile: false,
    allowAnalytics: true,
  })

  const sections = [
    { id: "notifications" as const, label: "Notificaciones", icon: Bell },
    { id: "privacy" as const, label: "Privacidad", icon: Eye },
    { id: "security" as const, label: "Seguridad", icon: Lock },
    { id: "data" as const, label: "Datos", icon: Download },
  ]

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Configuración</h1>
            <p className="text-muted-foreground mt-1">Personaliza tu experiencia en EcoSmart</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Sidebar Menu */}
            <div className="md:col-span-1">
              <div className="space-y-2 sticky top-4">
                {sections.map((section) => {
                  const IconComponent = section.icon
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                        activeSection === section.id
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                      <span>{section.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Content Area */}
            <div className="md:col-span-3 space-y-6">
              {/* Notifications Settings */}
              {activeSection === "notifications" && (
                <Card className="rounded-xl border border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5 text-primary" />
                      Notificaciones
                    </CardTitle>
                    <CardDescription>Controla cómo recibes las notificaciones</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Notificaciones por Email</Label>
                        <p className="text-sm text-muted-foreground">Recibe alertas por correo electrónico</p>
                      </div>
                      <Switch
                        checked={notifications.email}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Alertas de Consumo</Label>
                        <p className="text-sm text-muted-foreground">Notificaciones de consumo anormalmente alto</p>
                      </div>
                      <Switch
                        checked={notifications.alerts}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, alerts: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Reportes Mensuales</Label>
                        <p className="text-sm text-muted-foreground">Recibe tus reportes automáticos</p>
                      </div>
                      <Switch
                        checked={notifications.reports}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, reports: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Actualizaciones de Producto</Label>
                        <p className="text-sm text-muted-foreground">Nuevas funciones y mejoras</p>
                      </div>
                      <Switch
                        checked={notifications.updates}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, updates: checked })}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Privacy Settings */}
              {activeSection === "privacy" && (
                <Card className="rounded-xl border border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5 text-primary" />
                      Privacidad
                    </CardTitle>
                    <CardDescription>Manage your privacy preferences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Perfil Público</Label>
                        <p className="text-sm text-muted-foreground">Permite que otros vean tu perfil</p>
                      </div>
                      <Switch
                        checked={privacy.publicProfile}
                        onCheckedChange={(checked) => setPrivacy({ ...privacy, publicProfile: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Análisis de Datos</Label>
                        <p className="text-sm text-muted-foreground">Ayúdanos a mejorar con datos anónimos</p>
                      </div>
                      <Switch
                        checked={privacy.allowAnalytics}
                        onCheckedChange={(checked) => setPrivacy({ ...privacy, allowAnalytics: checked })}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Security Settings */}
              {activeSection === "security" && (
                <Card className="rounded-xl border border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-primary" />
                      Seguridad
                    </CardTitle>
                    <CardDescription>Protege tu cuenta</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Contraseña</Label>
                      <p className="text-sm text-muted-foreground mb-3">Cambiar tu contraseña</p>
                      <Button variant="outline" className="rounded-lg bg-transparent">
                        Cambiar Contraseña
                      </Button>
                    </div>

                    <div>
                      <Label>Autenticación de Dos Factores</Label>
                      <p className="text-sm text-muted-foreground mb-3">Añade una capa de seguridad adicional</p>
                      <Button variant="outline" className="rounded-lg bg-transparent">
                        Habilitar 2FA
                      </Button>
                    </div>

                    <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <p className="text-sm text-primary font-semibold flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Última actividad: Hace 2 horas
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Data Management */}
              {activeSection === "data" && (
                <Card className="rounded-xl border border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Download className="w-5 h-5 text-primary" />
                      Gestión de Datos
                    </CardTitle>
                    <CardDescription>Controla tus datos personales</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Descargar Datos</Label>
                      <p className="text-sm text-muted-foreground mb-3">Obtén una copia de todos tus datos</p>
                      <Button variant="outline" className="rounded-lg gap-2 bg-transparent">
                        <Download className="w-4 h-4" />
                        Descargar Mi Información
                      </Button>
                    </div>

                    <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-destructive">Eliminar Cuenta</p>
                          <p className="text-sm text-destructive/80 mt-1">Esta acción no se puede deshacer</p>
                        </div>
                        <Button
                          variant="outline"
                          className="text-destructive hover:text-destructive rounded-lg bg-transparent whitespace-nowrap"
                        >
                          Eliminar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Save Button */}
              <div className="flex gap-3">
                <Button className="rounded-lg">Guardar Cambios</Button>
                <Button variant="outline" className="rounded-lg bg-transparent">
                  Descartar
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
