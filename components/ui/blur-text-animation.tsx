"use client"
import React, { useEffect, useRef, useState, useMemo } from "react"
interface WordData { text: string; duration: number; delay: number; blur: number; scale?: number }
interface BlurTextAnimationProps { text?: string; words?: WordData[]; className?: string; fontSize?: string; textColor?: string; animationDelay?: number }
export default function BlurTextAnimation({ text = "We forge champions. Every rep. Every day.", className = "", fontSize = "text-4xl md:text-5xl lg:text-6xl", textColor = "text-white", animationDelay = 4000 }: BlurTextAnimationProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const animationTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined)
  const resetTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined)
  const textWords = useMemo(() => {
    const splitWords = text.split(" ")
    const totalWords = splitWords.length
    return splitWords.map((word, index) => {
      const progress = index / totalWords
      return { text: word, duration: 2.2 + Math.cos(index * 0.3) * 0.3, delay: index * 0.06 + Math.pow(progress, 0.8) * 0.5, blur: 12 + Math.floor(Math.random() * 8), scale: 0.9 + Math.sin(index * 0.2) * 0.05 }
    })
  }, [text])
  useEffect(() => {
    const startAnimation = () => {
      setTimeout(() => setIsAnimating(true), 200)
      let maxTime = 0
      textWords.forEach(w => { const t = w.delay + w.duration; maxTime = Math.max(maxTime, t) })
      animationTimeoutRef.current = setTimeout(() => { setIsAnimating(false); resetTimeoutRef.current = setTimeout(startAnimation, animationDelay) }, (maxTime + 1) * 1000)
    }
    startAnimation()
    return () => { if (animationTimeoutRef.current) clearTimeout(animationTimeoutRef.current); if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current) }
  }, [textWords, animationDelay])
  return (
    <div className={`${className}`}>
      <p className={`${textColor} ${fontSize} font-light leading-relaxed tracking-wide`}>
        {textWords.map((word, index) => (
          <span key={index} className={`inline-block transition-all ${isAnimating ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDuration: `${word.duration}s`, transitionDelay: `${word.delay}s`, transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', filter: isAnimating ? 'blur(0px) brightness(1)' : `blur(${word.blur}px) brightness(0.6)`, transform: isAnimating ? 'translateY(0) scale(1)' : `translateY(20px) scale(${word.scale || 1})`, marginRight: '0.35em', willChange: 'filter, transform, opacity' }}>{word.text}</span>
        ))}
      </p>
    </div>
  )
}
