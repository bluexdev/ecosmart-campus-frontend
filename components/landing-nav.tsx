"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useState, useEffect } from "react"

export function LandingNav() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const checkDark = () => {
      const dark = document.documentElement.classList.contains("dark")
      setIsDark(dark)
    }
    checkDark()
    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, { attributes: true })
    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark"
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark")
    setIsDark(!isDark)
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border/20 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="p-2 bg-primary rounded-lg">
            <Image 
              src="/favicon.ico" 
              alt="EcoSmart Logo" 
              width={20} 
              height={20} 
              className="text-primary-foreground"
            />
          </div>
          <span className="text-primary">EcoSmart</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="#" className="text-foreground/70 hover:text-foreground transition">
            Soluciones
          </Link>
          <Link href="#" className="text-foreground/70 hover:text-foreground transition">
            Beneficios
          </Link>
          <Link href="#" className="text-foreground/70 hover:text-foreground transition">
            Testimonios
          </Link>
          <Link href="#" className="text-foreground/70 hover:text-foreground transition">
            FAQ
          </Link>
          <Link href="#" className="text-foreground/70 hover:text-foreground transition">
            Contacto
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={toggleTheme} className="rounded-lg">
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
          <Link href="/login">
            <Button className="rounded-lg">Solicitar Demo</Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
