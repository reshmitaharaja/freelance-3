"use client"
import { useEffect } from "react"

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let lenis: any
    const initLenis = async () => {
      const Lenis = (await import("@studio-freight/lenis")).default
      lenis = new Lenis({
        duration: 1.0,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.2,
      })
      let rafId: number
      function raf(time: number) {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
      return () => {
        cancelAnimationFrame(rafId)
        lenis?.destroy()
      }
    }
    initLenis()
  }, [])
  return <>{children}</>
}
