"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/components/auth-provider"
import { DashboardLayout } from "@/components/dashboard-layout"
import ProtectedRoute from "@/components/protected-route"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Mail, Phone, MapPin, Building2, Users } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    institution: user?.institution || "",
    phone: "+51 987 654 321",
    location: "Lima, Perú",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    setIsEditing(false)
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Mi Perfil</h1>
            <p className="text-muted-foreground mt-1">Gestiona tu información personal</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Profile Section - Left (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Card */}
              <Card className="rounded-xl border border-border/50">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={`https://avatar.vercel.sh/${user?.email}`} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                          {user?.name?.substring(0, 2).toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h2 className="text-2xl font-bold">{user?.name}</h2>
                        <p className="text-muted-foreground">
                          {user?.role === "admin"
                            ? "Administrador"
                            : user?.role === "manager"
                              ? "Gestor"
                              : "Visualizador"}
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={() => setIsEditing(!isEditing)}
                      variant={isEditing ? "default" : "outline"}
                      className="rounded-lg whitespace-nowrap"
                    >
                      {isEditing ? "Cancelar" : "Editar Perfil"}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="text-sm font-medium">Nombre completo</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="rounded-lg mt-1"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="rounded-lg mt-1"
                    />
                  </div>

                  {/* Institution */}
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      Institución
                    </label>
                    <Input
                      type="text"
                      name="institution"
                      value={formData.institution}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="rounded-lg mt-1"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Teléfono
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="rounded-lg mt-1"
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Ubicación
                    </label>
                    <Input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="rounded-lg mt-1"
                    />
                  </div>

                  {isEditing && (
                    <Button onClick={handleSave} className="w-full rounded-lg">
                      Guardar Cambios
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Account Info */}
              <Card className="rounded-xl border border-border/50">
                <CardHeader>
                  <CardTitle>Información de Cuenta</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tipo de Cuenta:</span>
                    <span className="font-semibold">Premium</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fecha de Registro:</span>
                    <span className="font-semibold">15 de Enero, 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Última Actualización:</span>
                    <span className="font-semibold">Hace 2 horas</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Renovación de Suscripción:</span>
                    <span className="font-semibold">15 de Enero, 2025</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Right (1/3 width) */}
            <div className="lg:col-span-1 space-y-6">
              {/* Edificios Gestionados */}
              <Card className="rounded-xl border border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Building2 className="w-5 h-5 text-primary" />
                    Edificios
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-primary">4</p>
                  <p className="text-sm text-muted-foreground mt-2">Bajo Gestión</p>
                </CardContent>
              </Card>

              {/* Miembros del Equipo */}
              <Card className="rounded-xl border border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="w-5 h-5 text-primary" />
                    Equipo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-primary">12</p>
                  <p className="text-sm text-muted-foreground mt-2">Miembros Activos</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
