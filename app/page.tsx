"use client"
import { createContext, useState } from "react"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { WorkSection } from "@/components/work-section"
import { JournalSection } from "@/components/journal-section"
import { ContactSection } from "@/components/contact-section"
import CustomCursor from "@/components/ui/cursor"

export const TextSizeContext = createContext<{
  size: "small" | "medium" | "large"
  setSize: (size: "small" | "medium" | "large") => void
}>({
  size: "medium",
  setSize: () => {},
})

export default function PortfolioPage() {
  const [textSize, setTextSize] = useState<"small" | "medium" | "large">("medium")

  return (
    <TextSizeContext.Provider value={{ size: textSize, setSize: setTextSize }}>
            <CustomCursor />

      <main className="relative bg-white">
        <Navigation />
        <HeroSection />
        <WorkSection />
        <AboutSection />
        {/* <JournalSection /> */}
        <ContactSection />
      </main>
    </TextSizeContext.Provider>
  )
}
