"use client"

import { useContext, useEffect, useState, useCallback } from "react"
import Image from "next/image"
import { TextSizeContext } from "@/app/page"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Schorazone Platform",
    description:
      "A comprehensive learning management solution designed for English centers, individuals who want to open online teaching classes, or universities seeking an integrated management system.",
    role: "Branding / UIUX Designer / Graphic Designer",
    year: "2025",
    images: [
      "/schorazone/1.png", "/schorazone/2.png", "/schorazone/3.png",
      "/schorazone/4.png", "/schorazone/5.png", "/schorazone/6.png",
      "/schorazone/7.png", "/schorazone/8.png", "/schorazone/9.png",
    ],
  },
  {
    id: 2,
    title: "Tech Forum",
    description:
      "A technology community for sharing knowledge through blogs, designed for both web and mobile platforms. Includes a full-featured blog publishing system with an editor, content moderation, and management by admins across specialized topic groups.",
    role: "UIUX Designer / Graphic Designer / Logo Designer",
    year: "2025",
    images: [
      "/AIRR/1.png", "/AIRR/2.png", "/AIRR/3.png", "/AIRR/4.png",
      "/AIRR/5.png", "/AIRR/6.png", "/AIRR/7.png", "/AIRR/8.png",
      "/AIRR/9.png", "/AIRR/10.png", "/AIRR/11.png", "/AIRR/12.png",
    ],
  },
  {
    id: 3,
    title: "L'echo",
    description:
      "E-commerce website design for the cosmetic brand L’echo",
    role: "UIUX Designer",
    year: "2025",
    images: [
      "/lecho/1.png", "/lecho/2.png", "/lecho/3.png",
      "/lecho/4.png", "/lecho/5.png", "/lecho/6.png",
    ],
  },
  {
    id: 4,
    title: "Old Book Market Mobile App",
    description:
      "A peer-to-peer marketplace mobile application for buying and selling used books. The platform connects readers who want to exchange or sell their old books, featuring intuitive navigation, personalized recommendations, and an easy listing process",
    role: "UIUX Designer",
    year: "2024",
    images: [
      "/booklette/1.png", "/booklette/2.png", "/booklette/3.png",
      "/booklette/4.png", "/booklette/5.png", "/booklette/6.png",
    ],
  },
]

export function WorkSection() {
  const { size } = useContext(TextSizeContext)
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  // 🎯 Mở modal
  const handleOpen = (projectId: number, index: number) => {
    setSelectedProject(projectId)
    setSelectedIndex(index)
  }

  const handleClose = useCallback(() => {
    setSelectedProject(null)
    setSelectedIndex(null)
  }, [])

  // ⏭ Tiếp
  const handleNext = useCallback(() => {
    if (selectedProject === null || selectedIndex === null) return
    const project = projects.find((p) => p.id === selectedProject)
    if (!project) return
    setSelectedIndex((prev) => ((prev! + 1) % project.images.length))
  }, [selectedProject, selectedIndex])

  // ⏮ Lùi
  const handlePrev = useCallback(() => {
    if (selectedProject === null || selectedIndex === null) return
    const project = projects.find((p) => p.id === selectedProject)
    if (!project) return
    setSelectedIndex((prev) => (prev! - 1 + project.images.length) % project.images.length)
  }, [selectedProject, selectedIndex])

  // ⌨️ Điều khiển bằng bàn phím
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProject === null) return
      if (e.key === "ArrowRight") handleNext()
      if (e.key === "ArrowLeft") handlePrev()
      if (e.key === "Escape") handleClose()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedProject, handleNext, handlePrev, handleClose])

  // 🪄 Fade-in khi scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("animate-fade-in-up")
        })
      },
      { threshold: 0.1 },
    )
    document.querySelectorAll(".fade-in-element").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const titleSize = {
    small: "text-6xl md:text-7xl",
    medium: "text-7xl md:text-8xl",
    large: "text-8xl md:text-9xl",
  }[size]

  const currentImage =
    selectedProject !== null && selectedIndex !== null
      ? projects.find((p) => p.id === selectedProject)?.images[selectedIndex]
      : null

  return (
    <section id="work" className="relative bg-white">
      <div className="mx-4">
        {projects.map((project, index) => (
          <div key={project.id} className="fade-in-element opacity-0" style={{ animationDelay: `${index * 200}ms` }}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-6 min-h-screen">
              {/* Left: title */}
              <div className="md:col-span-4">
                <div className="sticky top-20">
                  <h3 className={`${titleSize} tracking-tighter leading-[0.9]`}>{project.title}</h3>
                </div>
              </div>

              {/* Right: content */}
              <div className="md:col-span-8 space-y-12">
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-12 md:col-span-6">
                    <p className="text-sm leading-relaxed">{project.description}</p>
                  </div>
                  <div className="col-span-6 md:col-span-3">
                    <p className="text-sm tracking-wider">{project.role}</p>
                  </div>
                  <div className="col-span-6 md:col-span-3">
                    <p className="text-sm tracking-wider">{project.year}</p>
                  </div>
                </div>

                {/* Images */}
                <div
                  className={`grid gap-0.5 ${
                    project.id === 1 || project.id === 2 || project.id === 4
                      ? "grid-cols-1 md:grid-cols-3"
                      : "grid-cols-1 md:grid-cols-2"
                  }`}
                >
                  {project.images.map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className="relative aspect-[4/3] overflow-hidden bg-gray-100 group cursor-pointer"
                      onClick={() => handleOpen(project.id, imgIndex)}
                    >
                      <Image
                        src={image}
                        alt={`${project.title} preview ${imgIndex + 1}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {index < projects.length - 1 && <div className="border-t border-black" />}
          </div>
        ))}
      </div>

      {/* Modal xem ảnh */}
      {currentImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fadeIn"
          onClick={handleClose}
        >
          <div
            className="relative max-w-5xl w-full px-4"
            onClick={(e) => e.stopPropagation()} // tránh click ngoài tắt
          >
            <Image
              src={currentImage}
              alt="Preview"
              width={1200}
              height={800}
              className="rounded-xl object-contain w-full max-h-[80vh] mx-auto transition-opacity duration-300"
            />
            {/* Nút đóng */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition"
            >
              <X size={32} />
            </button>
            {/* Prev */}
            <button
              onClick={handlePrev}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition"
            >
              <ChevronLeft size={40} />
            </button>
            {/* Next */}
            <button
              onClick={handleNext}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition"
            >
              <ChevronRight size={40} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
