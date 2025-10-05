"use client"

import { useContext, useEffect } from "react"
import { TextSizeContext } from "@/app/page"

export function AboutSection() {
  const { size } = useContext(TextSizeContext)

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

  const headingSize = {
    small: "text-4xl md:text-5xl",
    medium: "text-5xl md:text-6xl",
    large: "text-6xl md:text-7xl",
  }[size]

  return (
    <section id="about" className="relative py-20 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-8 space-y-8">
            <h2
              className={`fade-in-element opacity-0 ${headingSize} tracking-tighter leading-tight text-balance`}
            >
              I design intuitive interfaces, craft seamless experiences, and create design systems that scale.
            </h2>
            <p className="fade-in-element opacity-0 text-sm md:text-xl text-white leading-relaxed [animation-delay:200ms]">
              With a focus on user-centered design and attention to detail, I transform complex challenges into elegant
              solutions that resonate with users and drive business goals.
            </p>
          </div>
          <div className="md:col-span-4 fade-in-element opacity-0 [animation-delay:400ms]">
            <div className="aspect-square rounded-full overflow-hidden border border-white/10">
              <img
                src="/avt.png"
                alt="Profile"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
