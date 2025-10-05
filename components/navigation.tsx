"use client"

import { useEffect, useState } from "react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-black">
      <div className="max-w-[1400px] mx-auto px-4 py-2 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("hero")}
          className="text-base tracking-tight hover:opacity-70 transition-opacity"
        >
          Khang Phan
        </button>
        <div className="flex items-center gap-12">
          <button onClick={() => scrollToSection("work")} className="text-sm text-black/60 hover:text-black transition-opacity">
            Work
          </button>
          <button onClick={() => scrollToSection("about")} className="text-sm text-black/60 hover:text-black transition-opacity">
            About
          </button>
          <button onClick={() => scrollToSection("contact")} className="text-sm text-black/60 hover:text-black transition-opacity">
            Contact
          </button>
        </div>
      </div>
    </nav>
  )
}