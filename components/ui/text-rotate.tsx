"use client"
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface TextRotateHandle {
  next: () => void
  prev: () => void
  jumpTo: (index: number) => void
}

interface TextRotateProps {
  texts: string[]
  className?: string
  rotationInterval?: number
  auto?: boolean
  loop?: boolean
  splitBy?: "words" | "characters"
  staggerDuration?: number
  transition?: object
}

const TextRotate = forwardRef<TextRotateHandle, TextRotateProps>(
  (
    {
      texts,
      className,
      rotationInterval = 3000,
      auto = true,
      loop = true,
      splitBy = "words",
      staggerDuration = 0.03,
      transition = { type: "spring", damping: 20, stiffness: 200 },
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [direction, setDirection] = useState(1)
    const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

    const next = useCallback(() => {
      setDirection(1)
      setCurrentIndex((prev) => {
        if (prev === texts.length - 1) return loop ? 0 : prev
        return prev + 1
      })
    }, [texts.length, loop])

    const prev = useCallback(() => {
      setDirection(-1)
      setCurrentIndex((prev) => {
        if (prev === 0) return loop ? texts.length - 1 : prev
        return prev - 1
      })
    }, [texts.length, loop])

    const jumpTo = useCallback(
      (index: number) => {
        const clampedIndex = Math.max(0, Math.min(texts.length - 1, index))
        setDirection(clampedIndex > currentIndex ? 1 : -1)
        setCurrentIndex(clampedIndex)
      },
      [texts.length, currentIndex]
    )

    useImperativeHandle(ref, () => ({ next, prev, jumpTo }))

    useEffect(() => {
      if (!auto) return
      intervalRef.current = setInterval(next, rotationInterval)
      return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
    }, [auto, rotationInterval, next])

    const currentText = texts[currentIndex]
    const chars = splitBy === "characters" ? currentText.split("") : currentText.split(" ")

    return (
      <div className={cn("relative overflow-hidden", className)}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={currentIndex} className="flex flex-wrap justify-center">
            {chars.map((char, i) => (
              <motion.span
                key={`${currentIndex}-${i}`}
                custom={direction}
                initial={{ y: direction > 0 ? "110%" : "-110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: direction > 0 ? "-110%" : "110%", opacity: 0 }}
                transition={{ ...transition, delay: i * staggerDuration }}
                className="inline-block"
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    )
  }
)

TextRotate.displayName = "TextRotate"

export default TextRotate
