"use client"

import React, { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import TextRoll from "@/components/ui/text-roll"
import BlurTextAnimation from "@/components/ui/blur-text-animation"
import { ZoomParallax } from "@/components/ui/zoom-parallax"
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1"

// ─── STAT COUNTER ─────────────────────────────────────────────────────────────

function StatCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let startTime: number | undefined
    const animate = (timestamp: number) => {
      if (startTime === undefined) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / 2000, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * end))
      if (progress < 1) requestAnimationFrame(animate)
      else setCount(end)
    }
    requestAnimationFrame(animate)
  }, [started, end])

  return (
    <div ref={ref}>
      <div style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-4xl md:text-5xl text-[#D8CFBC]">
        {count}{suffix}
      </div>
      <div className="text-[#D8CFBC]/60 text-xs md:text-sm mt-1 tracking-widest uppercase">{label}</div>
    </div>
  )
}

// ─── DATA ─────────────────────────────────────────────────────────────────────

const testimonials = [
  { text: "IRONFORGE completely transformed my body and mindset. Lost 30 lbs in 4 months!", image: "https://randomuser.me/api/portraits/men/11.jpg", name: "James Okafor", role: "Member since 2023" },
  { text: "The trainers here are world-class. Marcus helped me deadlift twice my bodyweight.", image: "https://randomuser.me/api/portraits/women/22.jpg", name: "Priya Sharma", role: "Pro Member" },
  { text: "Best gym investment I've ever made. The facility is immaculate and the community is amazing.", image: "https://randomuser.me/api/portraits/men/33.jpg", name: "Tyler Brooks", role: "Elite Member" },
  { text: "Diana's HIIT classes are brutal in the best way. I've never been fitter in my life.", image: "https://randomuser.me/api/portraits/women/44.jpg", name: "Sofia Martinez", role: "Member since 2022" },
  { text: "I was a complete beginner. IRONFORGE made me feel welcome and now I compete locally.", image: "https://randomuser.me/api/portraits/men/55.jpg", name: "Raj Patel", role: "Starter Member" },
  { text: "The 24/7 access as an Elite member is a game changer. I train at 5am with no issues.", image: "https://randomuser.me/api/portraits/women/66.jpg", name: "Hannah Lee", role: "Elite Member" },
  { text: "Alex's mobility classes fixed my chronic back pain. I can squat heavy again!", image: "https://randomuser.me/api/portraits/men/77.jpg", name: "Chris Nguyen", role: "Pro Member" },
  { text: "The nutrition guidance alone was worth the Elite membership. Down 15kg, feeling incredible.", image: "https://randomuser.me/api/portraits/women/88.jpg", name: "Amina Diallo", role: "Elite Member" },
  { text: "Every piece of equipment is top-tier and always maintained. Zero excuses to skip.", image: "https://randomuser.me/api/portraits/men/99.jpg", name: "Leo Fernandez", role: "Member since 2024" },
]

const trainers = [
  {
    name: "MARCUS STEEL",
    specialty: "Powerlifting & Strength",
    best: "Building raw muscle mass and max strength",
    achievement: "National Powerlifting Champion 2022",
    sessions: "240+ clients transformed",
    photo: "/image3.png",
    tag: "STRENGTH",
  },
  {
    name: "DIANA CROSS",
    specialty: "HIIT & Fat Loss",
    best: "Burning belly fat and full body conditioning",
    achievement: "Certified NASM Fat Loss Specialist",
    sessions: "180+ body transformations",
    photo: "/image4.png",
    tag: "FAT LOSS",
  },
  {
    name: "ALEX RIVERA",
    specialty: "Yoga & Mobility",
    best: "Flexibility, posture correction and recovery",
    achievement: "500hr Certified Yoga Instructor",
    sessions: "300+ mobility plans",
    photo: "/image5.png",
    tag: "MOBILITY",
  },
  {
    name: "SOFIA BANKS",
    specialty: "Nutrition & Body Recomposition",
    best: "Lean muscle gain while losing fat simultaneously",
    achievement: "MS in Sports Nutrition",
    sessions: "400+ custom meal plans",
    photo: "/image13.png",
    tag: "NUTRITION",
  },
]

const pricingPlans = [
  {
    name: "STARTER",
    price: "$29",
    period: "/mo",
    features: ["Access to gym floor", "Locker room", "2 group classes/week", "Basic app access"],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "PRO",
    price: "$59",
    period: "/mo",
    features: ["Everything in Starter", "Unlimited classes", "1 PT session/month", "Nutrition guide", "Priority booking"],
    popular: true,
    cta: "Get Pro",
  },
  {
    name: "ELITE",
    price: "$99",
    period: "/mo",
    features: ["Everything in Pro", "Daily PT sessions", "Custom meal plan", "24/7 gym access", "VIP lounge"],
    popular: false,
    cta: "Go Elite",
  },
]

const galleryImages = [
  { src: "/image6.png", alt: "Athlete 1" },
  { src: "/image7.png", alt: "Athlete 2" },
  { src: "/image8.png", alt: "Athlete 3" },
  { src: "/image9.png", alt: "Athlete 4" },
  { src: "/image10.png", alt: "Athlete 5" },
  { src: "/image11.png", alt: "Athlete 6" },
  { src: "/image12.png", alt: "Athlete 7" },
]

const aboutImages = [
  { src: "/image2.png", alt: "Gym training" },
  { src: "/image3.png", alt: "Strength workout" },
  { src: "/image4.png", alt: "Fitness training" },
  { src: "/image5.png", alt: "Gym equipment" },
]

const navLinks = ["Home", "About", "Trainers", "Pricing", "Contact"]

const sectionIds: Record<string, string> = {
  Home: "home",
  About: "about",
  Trainers: "trainers",
  Pricing: "pricing",
  Contact: "contact",
}

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: "smooth" })
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#11120D]/90 backdrop-blur-md border-b border-[#565449]/30">
      {/* Main nav row */}
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        <span style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-2xl md:text-3xl text-[#D8CFBC] tracking-wider">
          IRONFORGE
        </span>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(sectionIds[link])}
              className="text-[#FFFBF4] text-sm cursor-pointer bg-transparent border-none p-0"
            >
              <TextRoll className="text-sm text-[#FFFBF4]">{link}</TextRoll>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollToSection("contact")}
            className="hidden sm:block border border-[#D8CFBC] text-[#D8CFBC] px-4 md:px-6 py-2 text-sm font-medium hover:bg-[#D8CFBC] hover:text-[#11120D] transition-all duration-200"
          >
            JOIN NOW
          </button>
          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
          >
            <span className={`block w-6 h-0.5 bg-[#D8CFBC] transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#D8CFBC] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#D8CFBC] transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[#11120D] border-t border-[#565449]/30"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => { scrollToSection(sectionIds[link]); setMenuOpen(false) }}
                  className="text-[#FFFBF4] text-base text-left py-3 px-2 border-b border-[#565449]/20 last:border-0"
                >
                  {link}
                </button>
              ))}
              <button
                onClick={() => { scrollToSection("contact"); setMenuOpen(false) }}
                className="mt-3 border border-[#D8CFBC] text-[#D8CFBC] px-6 py-3 text-sm font-medium hover:bg-[#D8CFBC] hover:text-[#11120D] transition-all duration-200"
              >
                JOIN NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info ticker bar */}
      <div className="w-full border-t border-[#565449]/20 bg-[#11120D]/95 backdrop-blur-sm">
        <div className="flex items-center px-4 md:px-8 py-2 overflow-hidden gap-4">
          {/* Category tags — hidden on mobile */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            {["Strength", "Conditioning", "Nutrition", "Recovery"].map((tag) => (
              <span
                key={tag}
                className="text-[10px] tracking-[0.15em] uppercase px-3 py-1 rounded-full border border-[#565449]/50 text-[#D8CFBC]/70 hover:border-[#D8CFBC]/50 hover:text-[#D8CFBC] transition-all cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Marquee */}
          <div className="flex-1 md:mx-8 overflow-hidden min-w-0">
            <div className="ticker-marquee flex whitespace-nowrap gap-12">
              {[...Array(2)].map((_, i) => (
                <span key={i} className="text-[10px] tracking-[0.2em] uppercase text-[#565449] flex gap-12">
                  <span>★ Open 6AM – 11PM Daily</span>
                  <span>★ Free Trial Week For New Members</span>
                  <span>★ Personal Training Available</span>
                  <span>★ State Of The Art Equipment</span>
                  <span>★ 500+ Members Strong</span>
                </span>
              ))}
            </div>
          </div>

          {/* View Plans CTA — hidden on mobile */}
          <a
            href="#pricing"
            onClick={(e) => { e.preventDefault(); scrollToSection("pricing") }}
            className="hidden md:flex flex-shrink-0 text-[10px] tracking-[0.2em] uppercase text-[#D8CFBC] hover:text-white transition-colors items-center gap-1 group"
          >
            View Plans
            <span className="group-hover:translate-x-1 transition-transform inline-block">↗</span>
          </a>
        </div>
      </div>
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const [showStory, setShowStory] = useState(false)
  const rightRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  return (
    <section id="home" className="min-h-screen bg-[#11120D] flex items-start md:items-center pt-28">
      {showStory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setShowStory(false)}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-[90vw] max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src="https://www.youtube.com/embed/4-zjQvTDnbw?autoplay=1&rel=0"
              title="IRONFORGE Story"
              allow="autoplay; fullscreen"
              allowFullScreen
              className="w-full h-full rounded-xl"
            />
            <button
              onClick={() => setShowStory(false)}
              className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-[#D8CFBC] text-[#11120D] font-bold text-lg flex items-center justify-center hover:scale-110 transition-transform"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}

      <div className="flex flex-col md:flex-row w-full">
        {/* LEFT */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:pl-16 md:pr-8 gap-5 md:gap-6 pt-10 pb-4 md:py-0">
          <span className="text-[#D8CFBC] text-xs tracking-[0.3em] uppercase font-medium">
            EST. 2024 • PREMIUM FITNESS
          </span>
          <div>
            <h1
              style={{ fontFamily: "'Bebas Neue', cursive" }}
              className="text-[clamp(3rem,13vw,10rem)] text-[#FFFBF4] leading-none cursor-default"
            >
              <TextRoll
                className="text-[clamp(3rem,13vw,10rem)] text-[#FFFBF4]"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                FORGE YOUR
              </TextRoll>
            </h1>
            <h1
              style={{ fontFamily: "'Bebas Neue', cursive" }}
              className="text-[clamp(3rem,13vw,10rem)] leading-none cursor-default"
            >
              <TextRoll
                className="text-[clamp(3rem,13vw,10rem)] text-[#D8CFBC]"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                LIMIT
              </TextRoll>
            </h1>
          </div>
          <BlurTextAnimation
            text="Push harder. Go further. Become unstoppable."
            fontSize="text-base md:text-xl lg:text-2xl"
            textColor="text-[#D8CFBC]/70"
            autoStart={true}
          />
          <div className="flex gap-3 md:gap-4 flex-wrap">
            <button
              onClick={() => scrollToSection("pricing")}
              className="bg-[#D8CFBC] text-[#11120D] font-bold px-6 md:px-8 py-3 md:py-4 text-sm md:text-base hover:scale-105 transition-transform duration-200"
            >
              START TODAY
            </button>
            <button
              onClick={() => setShowStory(true)}
              className="border border-[#FFFBF4]/30 text-[#FFFBF4] px-6 md:px-8 py-3 md:py-4 text-sm md:text-base hover:scale-105 transition-transform duration-200"
            >
              WATCH STORY
            </button>
          </div>
          <div className="flex gap-6 md:gap-12 mt-2">
            <StatCounter end={500} suffix="+" label="Members" />
            <StatCounter end={12} suffix="" label="Trainers" />
            <StatCounter end={8} suffix="" label="Years" />
          </div>
        </div>

        {/* RIGHT — floating image */}
        <div
          ref={rightRef}
          onMouseMove={(e) => {
            const rect = rightRef.current?.getBoundingClientRect()
            if (rect) setMousePos({ x: e.clientX - rect.left - 64, y: e.clientY - rect.top - 64 })
          }}
          className="w-full md:w-1/2 relative flex items-center justify-center overflow-hidden min-h-[55vw] md:min-h-screen"
        >
          {/* Cursor-follow glow */}
          <div
            className="absolute w-32 h-32 bg-[#D8CFBC]/15 rounded-full blur-2xl pointer-events-none z-20"
            style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)`, transition: "transform 80ms linear" }}
          />
          <div className="absolute w-96 h-96 bg-[radial-gradient(ellipse_at_center,#D8CFBC15,transparent_60%)] blur-3xl" />

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10"
          >
            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/image1.png"
                alt="IRONFORGE Athletes"
                width={580}
                height={720}
                className="object-contain"
                priority={true}
                unoptimized={true}
                style={{ maxHeight: "70vh", width: "auto", maxWidth: "90vw" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="bg-[#11120D] min-h-screen flex items-center">
      <div className="flex flex-col md:flex-row w-full">
        <div className="w-full md:w-1/2 px-6 md:px-16 py-16 md:py-24 flex flex-col justify-center gap-6">
          <span className="text-[#D8CFBC] text-sm tracking-[0.3em] uppercase font-medium">ABOUT US</span>
          <div style={{ fontFamily: "'Bebas Neue', cursive" }}>
            <BlurTextAnimation
              text="We are not just a gym. We are a movement. A community built on discipline, grit, and the relentless pursuit of greatness."
              fontSize="text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
              textColor="text-[#FFFBF4]"
              textClassName="leading-tight tracking-normal"
            />
          </div>
          <p className="text-[#D8CFBC]/60 text-sm md:text-base leading-relaxed">
            Founded in 2024, IRONFORGE was built for those who refuse to settle for average. Our state-of-the-art
            facility, world-class coaching, and passionate community make us the premier destination for serious
            fitness enthusiasts.
          </p>
          <hr className="border-[#565449]/40 mt-2" />
          <div className="flex flex-col gap-4">
            {["Expert Coaching", "State of the Art Equipment"].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#D8CFBC] flex-shrink-0" />
                <span className="text-[#FFFBF4]">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full md:w-1/2 px-6 md:px-8 pb-16 md:py-24 grid grid-cols-2 gap-3 md:gap-4 content-center">
          {aboutImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="overflow-hidden rounded-xl"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-32 sm:h-40 md:h-48 w-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────

function GallerySection() {
  return (
    <section id="gallery" className="bg-[#11120D]">
      <div className="py-16 md:py-20 text-center px-4">
        <h2 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-4xl md:text-7xl text-[#FFFBF4]">
          OUR GYM
        </h2>
        <p className="text-[#D8CFBC]/60 mt-2 tracking-widest text-xs md:text-sm uppercase">
          Scroll to explore our world-class facility
        </p>
      </div>
      <ZoomParallax images={galleryImages} />
    </section>
  )
}

// ─── TRAINERS ─────────────────────────────────────────────────────────────────

function TrainersSection() {
  const [activeTrainer, setActiveTrainer] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const trainerRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = trainerRefs.current.map((ref, index) => {
      if (!ref) return null
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveTrainer(index) },
        { threshold: 0.6, rootMargin: "-20% 0px -20% 0px" }
      )
      observer.observe(ref)
      return observer
    })
    return () => observers.forEach((obs) => obs?.disconnect())
  }, [])

  return (
    <section id="trainers" className="bg-[#11120D]" ref={sectionRef}>
      {/* Header */}
      <div className="text-center pt-16 md:pt-20 pb-6 md:pb-8 px-6 md:px-8">
        <span className="text-[#D8CFBC] text-xs tracking-[0.4em] uppercase">Meet The Team</span>
        <h2 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-4xl md:text-6xl text-[#FFFBF4] mt-3">
          YOUR COACHES
        </h2>
      </div>

      {/* Mobile layout — stacked cards */}
      <div className="md:hidden flex flex-col gap-5 px-4 pb-16">
        {trainers.map((trainer, i) => (
          <div key={trainer.name} className="border border-[#565449]/30 rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex gap-4 items-start">
              <img
                src={trainer.photo}
                alt={trainer.name}
                loading="lazy"
                decoding="async"
                className="w-20 h-24 object-cover object-top rounded-xl flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[#565449] text-[10px] tracking-[0.4em] uppercase">
                  0{i + 1} / 0{trainers.length}
                </span>
                <h3
                  style={{ fontFamily: "'Bebas Neue', cursive" }}
                  className="text-3xl text-[#FFFBF4] leading-none mt-1"
                >
                  {trainer.name}
                </h3>
                <p className="text-[#D8CFBC] text-sm font-light tracking-wide mt-1">{trainer.specialty}</p>
                <span className="mt-2 inline-block px-3 py-1 border border-[#D8CFBC]/40 text-[#D8CFBC] text-[10px] tracking-[0.3em] uppercase rounded-full">
                  {trainer.tag}
                </span>
              </div>
            </div>
            <div className="border-l-2 border-[#D8CFBC]/30 pl-4">
              <p className="text-[#FFFBF4]/70 text-sm leading-relaxed">
                <span className="text-[#D8CFBC] font-medium">Best for: </span>{trainer.best}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-[#D8CFBC]/60">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D8CFBC] flex-shrink-0" />
                {trainer.achievement}
              </div>
              <div className="flex items-center gap-2 text-xs text-[#D8CFBC]/60">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D8CFBC] flex-shrink-0" />
                {trainer.sessions}
              </div>
            </div>
            <button
              onClick={() => scrollToSection("contact")}
              className="self-start px-5 py-2.5 border border-[#D8CFBC]/40 text-[#D8CFBC] text-xs tracking-[0.3em] uppercase hover:bg-[#D8CFBC] hover:text-[#11120D] transition-all duration-300"
            >
              Book Session
            </button>
          </div>
        ))}
      </div>

      {/* Desktop layout — sticky scroll */}
      <div className="hidden md:flex relative">
        {/* LEFT — sticky image panel */}
        <div className="w-1/2 sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden bg-[#11120D]">
          <div
            className="absolute inset-0 transition-all duration-700"
            style={{ background: "radial-gradient(ellipse at center, #56544930, transparent 70%)" }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrainer}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 1.02 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="relative z-10 flex flex-col items-center gap-4"
            >
              <img
                src={trainers[activeTrainer].photo}
                alt={trainers[activeTrainer].name}
                loading="lazy"
                decoding="async"
                className="w-72 h-80 object-cover object-top rounded-2xl"
                style={{ boxShadow: "0 40px 80px rgba(0,0,0,0.7)" }}
              />
              <span className="px-5 py-1.5 border border-[#D8CFBC]/40 text-[#D8CFBC] text-xs tracking-[0.3em] uppercase rounded-full">
                {trainers[activeTrainer].tag}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="absolute bottom-10 flex gap-2 items-center">
            {trainers.map((_, i) => (
              <div
                key={i}
                onClick={() => setActiveTrainer(i)}
                className="rounded-full cursor-pointer transition-all duration-300"
                style={{
                  width: i === activeTrainer ? 28 : 7,
                  height: 7,
                  background: i === activeTrainer ? "#D8CFBC" : "#565449",
                }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — scrollable trainer info */}
        <div className="w-1/2 flex flex-col">
          {trainers.map((trainer, i) => (
            <div
              key={trainer.name}
              ref={(el) => { trainerRefs.current[i] = el }}
              className="min-h-screen flex items-center px-14 py-20 border-b border-[#565449]/20"
            >
              <div className="flex flex-col gap-5 max-w-md">
                <span className="text-[#565449] text-xs tracking-[0.4em] uppercase">
                  0{i + 1} / 0{trainers.length}
                </span>
                <h3
                  style={{ fontFamily: "'Bebas Neue', cursive" }}
                  className="text-7xl text-[#FFFBF4] leading-none"
                >
                  {trainer.name}
                </h3>
                <p className="text-[#D8CFBC] text-base font-light tracking-wide">{trainer.specialty}</p>
                <div className="border-l-2 border-[#D8CFBC]/30 pl-5 py-1">
                  <p className="text-[#FFFBF4]/70 text-sm leading-relaxed">
                    <span className="text-[#D8CFBC] font-medium">Best for: </span>{trainer.best}
                  </p>
                </div>
                <div className="flex flex-col gap-2 mt-1">
                  <div className="flex items-center gap-3 text-sm text-[#D8CFBC]/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D8CFBC] flex-shrink-0" />
                    {trainer.achievement}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#D8CFBC]/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D8CFBC] flex-shrink-0" />
                    {trainer.sessions}
                  </div>
                </div>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="self-start mt-2 px-7 py-3 border border-[#D8CFBC]/40 text-[#D8CFBC] text-xs tracking-[0.3em] uppercase hover:bg-[#D8CFBC] hover:text-[#11120D] transition-all duration-300"
                >
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PRICING ──────────────────────────────────────────────────────────────────

function PricingSection() {
  return (
    <section id="pricing" className="bg-[#11120D] py-16 md:py-24">
      <div className="text-center mb-4 px-6">
        <h2 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-4xl md:text-6xl text-[#FFFBF4]">
          CHOOSE YOUR PLAN
        </h2>
        <p className="text-[#D8CFBC]/60 mt-4 text-sm md:text-base">No contracts. No hidden fees. Just results.</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-6 justify-center mt-10 md:mt-16 flex-wrap px-4 md:px-8 items-center">
        {pricingPlans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: plan.popular ? 1.08 : 1.05,
              y: -10,
              transition: { type: "spring", stiffness: 400, damping: 20 },
            }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className={`rounded-3xl p-6 md:p-8 w-full sm:w-80 max-w-sm flex flex-col ${
              plan.popular
                ? "bg-[#D8CFBC] text-[#11120D] md:scale-105"
                : "bg-[#1a1b16] border border-[#565449]/40 text-[#FFFBF4]"
            }`}
            style={{ cursor: "pointer" }}
          >
            {plan.popular && (
              <span className="text-xs font-bold tracking-widest uppercase mb-4 bg-[#11120D]/20 text-[#11120D] px-3 py-1 rounded-full self-start">
                MOST POPULAR
              </span>
            )}
            <h3 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-3xl mb-2">
              {plan.name}
            </h3>
            <div className="flex items-end gap-1 mb-6">
              <span style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-5xl md:text-6xl">
                {plan.price}
              </span>
              <span className={`text-sm mb-3 ${plan.popular ? "text-[#11120D]/70" : "text-[#D8CFBC]/60"}`}>
                {plan.period}
              </span>
            </div>
            <ul className="flex flex-col gap-3 mb-8 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <CheckCircle2
                    className={`w-4 h-4 flex-shrink-0 ${plan.popular ? "text-[#11120D]" : "text-[#D8CFBC]"}`}
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              onClick={() => scrollToSection("contact")}
              className={`w-full py-3 font-bold rounded-xl transition-all hover:scale-105 ${
                plan.popular
                  ? "bg-[#11120D] text-[#D8CFBC] hover:bg-[#1a1b16]"
                  : "bg-[#D8CFBC] text-[#11120D] hover:bg-[#d8d4b0]"
              }`}
            >
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  const col1 = testimonials.slice(0, 3)
  const col2 = testimonials.slice(3, 6)
  const col3 = testimonials.slice(6, 9)

  return (
    <section id="testimonials" className="bg-[#11120D] py-16 md:py-24">
      <div className="text-center mb-10 md:mb-16 px-6">
        <h2 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-4xl md:text-5xl text-[#FFFBF4]">
          WHAT OUR MEMBERS SAY
        </h2>
        <p className="text-[#D8CFBC]/60 mt-4 text-sm md:text-base">Real results from real people.</p>
      </div>
      <div
        className="flex gap-4 md:gap-6 justify-center px-4 md:px-8 max-h-[740px] overflow-hidden"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
        }}
      >
        <TestimonialsColumn testimonials={col1} duration={15} widthClass="w-full sm:w-80" />
        <TestimonialsColumn testimonials={col2} duration={19} widthClass="hidden sm:block sm:w-80" />
        <TestimonialsColumn testimonials={col3} duration={17} widthClass="hidden lg:block lg:w-80" />
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer id="contact" className="bg-[#0a0b08] overflow-hidden">

      {/* Top columns */}
      <div className="border-t border-[#565449]/20 px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Column 1 — Brand */}
        <div className="flex flex-col gap-4">
          <span className="text-[#565449] text-xs tracking-[0.3em] uppercase">Ironforge</span>
          <p className="text-[#D8CFBC]/50 text-sm leading-relaxed">
            The premier destination for serious fitness enthusiasts. Built for those who refuse to settle.
          </p>
          <p className="text-[#D8CFBC]/40 text-xs mt-2">Est. 2024 · Rotterdam, NL</p>
        </div>

        {/* Column 2 — Programs */}
        <div className="flex flex-col gap-3">
          <span className="text-[#565449] text-xs tracking-[0.3em] uppercase mb-2">Programs</span>
          {["Powerlifting", "HIIT & Conditioning", "Yoga & Mobility", "Nutrition Coaching", "Personal Training", "Group Classes"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection("trainers")}
              className="text-[#D8CFBC]/50 text-sm text-left hover:text-[#D8CFBC] transition-colors tracking-wide"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Column 3 — Membership */}
        <div className="flex flex-col gap-3">
          <span className="text-[#565449] text-xs tracking-[0.3em] uppercase mb-2">Membership</span>
          {[
            { label: "Starter — $29/mo", id: "pricing" },
            { label: "Pro — $59/mo", id: "pricing" },
            { label: "Elite — $99/mo", id: "pricing" },
            { label: "Free Trial Week", id: "contact" },
            { label: "Gift a Membership", id: "contact" },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.id)}
              className="text-[#D8CFBC]/50 text-sm text-left hover:text-[#D8CFBC] transition-colors tracking-wide"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Column 4 — Connect */}
        <div className="flex flex-col gap-3">
          <span className="text-[#565449] text-xs tracking-[0.3em] uppercase mb-2">Connect</span>
          <a href="mailto:hello@ironforge.gym" className="text-[#D8CFBC]/50 text-sm hover:text-[#D8CFBC] transition-colors">
            hello@ironforge.gym
          </a>
          <a href="tel:+31612345678" className="text-[#D8CFBC]/50 text-sm hover:text-[#D8CFBC] transition-colors">
            +31 6 12 34 56 78
          </a>
          <div className="flex flex-col gap-2 mt-2">
            {["Instagram", "TikTok", "YouTube", "Newsletter"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[#D8CFBC]/50 text-sm hover:text-[#D8CFBC] transition-colors tracking-wide"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Massive IRONFORGE typography */}
      <div className="relative overflow-hidden border-t border-[#565449]/10">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ fontFamily: "'Bebas Neue', cursive" }}
          className="text-[22vw] leading-[0.85] text-[#FFFBF4] px-4 md:px-6 select-none tracking-tight"
        >
          IRONFORGE
        </motion.h2>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b08] via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#565449]/20 px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-[#565449] text-xs tracking-widest text-center sm:text-left">
          © 2024 IRONFORGE. ALL RIGHTS RESERVED.
        </span>
        <div className="flex gap-4 md:gap-6">
          <a href="#" className="text-[#565449] text-xs tracking-widest hover:text-[#D8CFBC] transition-colors uppercase">Privacy</a>
          <a href="#" className="text-[#565449] text-xs tracking-widest hover:text-[#D8CFBC] transition-colors uppercase">Terms</a>
          <a href="#" className="text-[#565449] text-xs tracking-widest hover:text-[#D8CFBC] transition-colors uppercase">Cookies</a>
        </div>
      </div>

    </footer>
  )
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <TrainersSection />
      <PricingSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
