"use client"

import { useEffect, useRef, useState } from "react"

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const parallaxRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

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
    const handleScroll = () => {
      const scrolled = window.scrollY

      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.3}px)`
      }
      if (gridRef.current) {
        gridRef.current.style.transform = `translateY(${scrolled * 0.5}px)`
      }
      if (textRef.current) {
        textRef.current.style.transform = `translateY(${scrolled * 0.2}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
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

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      <div
        ref={parallaxRef}
        className="absolute inset-0 opacity-10"
        style={{
          transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-black blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-black blur-3xl" />
      </div>

      <div
        ref={gridRef}
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
          transition: "transform 0.3s ease-out",
        }}
      />

      <div
        ref={textRef}
        className="container mx-auto px-6 relative z-10"
        style={{
          transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <h1 className="fade-in-element opacity-0 text-8xl md:text-[12rem] tracking-tighter leading-none">
            Khang Phan
          </h1>
          <p className="fade-in-element opacity-0 text-2xl md:text-4xl tracking-tight [animation-delay:200ms]">
            UI/UX Designer
          </p>
          <p className="fade-in-element opacity-0 text-xl md:text-xl max-w-2xl leading-relaxed [animation-delay:400ms]">
            Crafting digital experiences that connect, engage, and inspire.
          </p>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-gray-400"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  )
}
