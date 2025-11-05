"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await login(email, password)
      router.push("/dashboard")
    } catch (err) {
      setError("Error al iniciar sesión. Verifica tus credenciales.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background to-background/95 px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo Section */}
        <div className="flex flex-col items-center space-y-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg">
              <Image 
                src="/favicon.ico" 
                alt="EcoSmart Logo" 
                width={24} 
                height={24} 
                className="text-primary-foreground"
              />
            </div>
            <span className="text-2xl font-bold text-primary">EcoSmart</span>
          </div>
          <h1 className="text-3xl font-bold text-center">Bienvenido</h1>
          <p className="text-muted-foreground text-center">Gestión Energética Inteligente</p>
        </div>

        {/* Login Card */}
        <Card className="rounded-2xl border border-border/50">
          <CardHeader className="space-y-2">
            <CardTitle>Inicia sesión</CardTitle>
            <CardDescription>Accede a tu panel de control de energía</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  placeholder="tu@institucion.edu.pe"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="rounded-lg"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Contraseña</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="rounded-lg"
                  required
                />
              </div>

              {error && <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}

              <Button type="submit" disabled={isLoading} className="w-full rounded-lg font-semibold h-10">
                {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              ¿No tienes cuenta?{" "}
              <Link href="/register" className="text-primary font-semibold hover:underline">
                Regístrate aquí
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Demo Credentials */}
        <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
          <p className="text-xs font-semibold text-primary mb-2">CREDENCIALES DE DEMOSTRACIÓN</p>
          <p className="text-xs text-foreground/70">Email: demo@ecosmart.com.pe</p>
          <p className="text-xs text-foreground/70">Contraseña: demo123</p>
        </div>
      </div>
    </div>
  )
}
