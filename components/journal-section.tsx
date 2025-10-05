"use client"

import { useContext, useEffect, useRef } from "react"
import { TextSizeContext } from "@/app/page"

const journalEntries = [
  {
    id: 1,
    title: "The Future of Design Systems",
    date: "March 2024",
    excerpt: "Exploring how design systems evolve with AI and automation, and what it means for designers.",
  },
  {
    id: 2,
    title: "Minimalism in Modern UI",
    date: "February 2024",
    excerpt: "Why less is more, and how to create impactful designs with minimal elements.",
  },
  {
    id: 3,
    title: "Typography as a Design Tool",
    date: "January 2024",
    excerpt: "How bold typography can transform user experience and create memorable interfaces.",
  },
]

export function JournalSection() {
  const { size } = useContext(TextSizeContext)
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([])

  useEffect(() => {
    const handleScroll = () => {
      titleRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect()
          const scrollProgress = (window.innerHeight - rect.top) / window.innerHeight
          const offset = scrollProgress * 50 * (index % 2 === 0 ? 1 : -1)
          ref.style.transform = `translateX(${offset}px)`
        }
      })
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

  const titleSize = {
    small: "text-3xl md:text-4xl",
    medium: "text-4xl md:text-5xl",
    large: "text-5xl md:text-6xl",
  }[size]

  return (
    <section id="journal" className="relative py-6 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <h2 className="fade-in-element opacity-0 text-5xl md:text-7xl tracking-tighter">Journal</h2>
          <div className="space-y-12">
            {journalEntries.map((entry, index) => (
              <div
                key={entry.id}
                className="fade-in-element opacity-0 border-t border-black/10 pt-12"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-8">
                    <h3
                      ref={(el) => {
                        titleRefs.current[index] = el
                      }}
                      className={`${titleSize} tracking-tighter leading-tight transition-transform duration-300`}
                    >
                      {entry.title}
                    </h3>
                  </div>
                  <div className="md:col-span-4 space-y-4">
                    <p className="text-sm uppercase tracking-wider text-gray-500">{entry.date}</p>
                    <p className="text-base text-gray-600 leading-relaxed">{entry.excerpt}</p>
                    <button className="text-sm font-medium underline hover:no-underline transition-all">
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
