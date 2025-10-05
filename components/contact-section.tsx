"use client"

import type React from "react"

import { useContext, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { TextSizeContext } from "@/app/page"

export function ContactSection() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { size } = useContext(TextSizeContext)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMousePosition({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = document.querySelectorAll(".fade-in-element")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Contact form submitted:", { email, message })
  }

  const headingSize = {
    small: "text-5xl md:text-7xl",
    medium: "text-6xl md:text-8xl",
    large: "text-7xl md:text-9xl",
  }[size]

  return (
    <section id="contact" className="relative pt-20 bg-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-black blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 rounded-full bg-black blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2
            className={`fade-in-element opacity-0 ${headingSize} tracking-tighter text-center leading-none`}
          >
            Let's collaborate.
          </h2>
          <form onSubmit={handleSubmit} className="fade-in-element opacity-0 space-y-6 [animation-delay:200ms]">
            <div>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-6 py-4 text-lg border-2 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div>
              <textarea
                placeholder="Tell me about your project"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={6}
                className="w-full px-6 py-4 text-lg border-2 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none"
              />
            </div>
            <div className="text-center">
              <Button
                type="submit"
                size="lg"
                className="rounded-full bg-black text-white hover:bg-gray-800 transition-all text-base px-12 py-6"
              >
                Send Message
              </Button>
            </div>
          </form>
          <div className="fade-in-element opacity-0 text-center space-y-4 pt-12 [animation-delay:400ms]">
            <p className="text-gray-500">Or reach out directly</p>
            <a
              href="mailto:ptkhang.work@gmail.com"
              className="text-2xl font-bold hover:opacity-70 transition-opacity inline-block"
            >
              ptkhang.work@gmail.com
            </a>
          </div>
        </div>
      </div>
      <footer className="mt-32 py-8 border-t-2 border-gray-100 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2025 Khang Phan. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-500 hover:text-black transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-black transition-colors">
                Dribbble
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-black transition-colors">
                Behance
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}
