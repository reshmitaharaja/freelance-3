"use client"
import React, { useEffect, useRef, useState } from "react"

interface BlurTextAnimationProps {
  text?: string
  className?: string
  fontSize?: string
  textColor?: string
  textClassName?: string
  autoStart?: boolean
}

function getWordData(word: string, index: number, total: number) {
  const progress = index / Math.max(total - 1, 1)
  const duration = 1.8 + (index % 3) * 0.2
  const delay = index * 0.12 + progress * 0.3
  const blur = 12 + (index % 4) * 2
  const scale = 0.92 + (index % 5) * 0.01
  return { text: word, duration, delay, blur, scale }
}

export default function BlurTextAnimation({
  text = "We forge champions.",
  className = "",
  fontSize = "text-4xl md:text-5xl lg:text-6xl",
  textColor = "text-white",
  textClassName = "font-light leading-relaxed tracking-wide",
  autoStart = false,
}: BlurTextAnimationProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  const words = text.split(" ")
  const total = words.length
  const wordData = words.map((word, i) => getWordData(word, i, total))

  useEffect(() => {
    if (autoStart) {
      const timer = setTimeout(() => setIsAnimating(true), 800)
      return () => clearTimeout(timer)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          setTimeout(() => setIsAnimating(true), 300)
        }
      },
      { threshold: 0.2 }
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [autoStart])

  return (
    <div ref={containerRef} className={className}>
      <p className={`${textColor} ${fontSize} ${textClassName}`}>
        {wordData.map((word, index) => (
          <span
            key={`${word.text}-${index}`}
            className="inline-block"
            style={{
              transitionProperty: "opacity, filter, transform",
              transitionDuration: `${word.duration}s`,
              transitionDelay: `${word.delay}s`,
              transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              opacity: isAnimating ? 1 : 0,
              filter: isAnimating ? "blur(0px)" : `blur(${word.blur}px)`,
              transform: isAnimating
                ? "translateY(0px) scale(1)"
                : `translateY(20px) scale(${word.scale})`,
              marginRight: "0.35em",
              willChange: "filter, transform, opacity",
            }}
          >
            {word.text}
          </span>
        ))}
      </p>
    </div>
  )
}
