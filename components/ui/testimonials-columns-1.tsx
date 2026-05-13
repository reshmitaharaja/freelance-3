"use client"
import { motion } from "framer-motion"

interface Testimonial {
  text: string
  image: string
  name: string
  role: string
}

interface TestimonialsColumnProps {
  testimonials: Testimonial[]
  duration?: number
  className?: string
  widthClass?: string
}

export function TestimonialsColumn({ testimonials, duration = 15, className = "", widthClass = "w-80" }: TestimonialsColumnProps) {
  const doubled = [...testimonials, ...testimonials]
  return (
    <div className={`${widthClass} flex-shrink-0 overflow-hidden ${className}`}>
      <motion.div
        animate={{ y: ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        className="flex flex-col gap-4"
        style={{ willChange: "transform" }}
      >
        {doubled.map((t, i) => (
          <div key={i} className="bg-[#1a1b16] border border-[#565449]/30 rounded-2xl p-6 shadow-sm shadow-[#D8CFBC]/5">
            <p className="text-[#D8CFBC]/80 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
            <div className="flex items-center gap-3">
              <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
              <div>
                <p className="text-[#FFFBF4] text-sm font-medium">{t.name}</p>
                <p className="text-[#565449] text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
