"use client"

import { useEffect } from "react"

const skills = [
  { name: "Design", icon: "✦" },
  { name: "Prototype", icon: "◆" },
  { name: "Test", icon: "●" },
  { name: "Iterate", icon: "▲" },
]

const tools = [
  "Figma",
  "Sketch",
  "Adobe XD",
  "Prototyping",
  "User Research",
  "Usability Testing",
  "Wireframing",
  "Design Systems",
]

export function SkillsSection() {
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
    <section id="skills" className="relative py-32 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-20">
          <div className="space-y-8">
            <h2 className="fade-in-element opacity-0 text-5xl md:text-8xl font-black tracking-tighter leading-tight text-center">
              Design. Prototype.
              <br />
              Test. Iterate.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`fade-in-element opacity-0 text-center space-y-4`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-6xl md:text-7xl">{skill.icon}</div>
                <p className="text-xl md:text-2xl font-bold">{skill.name}</p>
              </div>
            ))}
          </div>

          <div className="fade-in-element opacity-0 pt-12 [animation-delay:400ms]">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">Tools & Expertise</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-6 py-3 border-2 border-white rounded-full text-sm md:text-base font-medium hover:bg-white hover:text-black transition-all cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
