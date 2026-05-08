"use client"

import React, { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import TextRoll from "@/components/ui/text-roll"
import BlurTextAnimation from "@/components/ui/blur-text-animation"
import { ZoomParallax } from "@/components/ui/zoom-parallax"
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1"

// ─── DATA ────────────────────────────────────────────────────────────────────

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
    photo: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&q=80",
    tag: "STRENGTH",
  },
  {
    name: "DIANA CROSS",
    specialty: "HIIT & Fat Loss",
    best: "Burning belly fat and full body conditioning",
    achievement: "Certified NASM Fat Loss Specialist",
    sessions: "180+ body transformations",
    photo: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80",
    tag: "FAT LOSS",
  },
  {
    name: "ALEX RIVERA",
    specialty: "Yoga & Mobility",
    best: "Flexibility, posture correction and recovery",
    achievement: "500hr Certified Yoga Instructor",
    sessions: "300+ mobility plans",
    photo: "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=600&q=80",
    tag: "MOBILITY",
  },
  {
    name: "SOFIA BANKS",
    specialty: "Nutrition & Body Recomposition",
    best: "Lean muscle gain while losing fat simultaneously",
    achievement: "MS in Sports Nutrition",
    sessions: "400+ custom meal plans",
    photo: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80",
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
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1280&q=80", alt: "Gym floor" },
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1280&q=80", alt: "Weights" },
  { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80", alt: "Trainer" },
  { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1280&q=80", alt: "Equipment" },
  { src: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80", alt: "Workout" },
  { src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1280&q=80", alt: "Training" },
  { src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1280&q=80", alt: "Athlete" },
]

const aboutImages = [
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80", alt: "Gym floor" },
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80", alt: "Weights" },
  { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80", alt: "Trainer" },
  { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80", alt: "Equipment" },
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

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#11120D]/80 backdrop-blur-md border-b border-[#565449]/20">
      <span style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-3xl text-[#D8CFBC] tracking-wider">
        IRONFORGE
      </span>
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
      <button
        onClick={() => scrollToSection("contact")}
        className="border border-[#D8CFBC] text-[#D8CFBC] px-6 py-2 text-sm font-medium hover:bg-[#D8CFBC] hover:text-[#11120D] transition-all duration-200"
      >
        JOIN NOW
      </button>
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const [showStory, setShowStory] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section id="home" className="min-h-screen bg-[#11120D] flex items-center pt-20">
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

      <div className="flex w-full min-h-[calc(100vh-80px)]">
        {/* LEFT */}
        <div className="w-1/2 flex flex-col justify-center pl-16 pr-8 gap-6">
          <span className="text-[#D8CFBC] text-xs tracking-[0.3em] uppercase font-medium">
            EST. 2024 • PREMIUM FITNESS
          </span>
          <div>
            <h1
              style={{ fontFamily: "'Bebas Neue', cursive" }}
              className="text-8xl lg:text-[10rem] text-[#FFFBF4] leading-none cursor-default"
            >
              <TextRoll
                className="text-8xl lg:text-[10rem] text-[#FFFBF4]"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                FORGE YOUR
              </TextRoll>
            </h1>
            <h1
              style={{ fontFamily: "'Bebas Neue', cursive" }}
              className="text-8xl lg:text-[10rem] leading-none cursor-default"
            >
              <TextRoll
                className="text-8xl lg:text-[10rem] text-[#D8CFBC]"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                LIMIT
              </TextRoll>
            </h1>
          </div>
          <BlurTextAnimation
            text="Push harder. Go further. Become unstoppable."
            fontSize="text-xl md:text-2xl"
            textColor="text-[#D8CFBC]/60"
            animationDelay={4000}
          />
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => scrollToSection("pricing")}
              className="bg-[#D8CFBC] text-[#11120D] font-bold px-8 py-4 hover:scale-105 transition-transform duration-200"
            >
              START TODAY
            </button>
            <button
              onClick={() => setShowStory(true)}
              className="border border-[#FFFBF4]/30 text-[#FFFBF4] px-8 py-4 hover:scale-105 transition-transform duration-200"
            >
              WATCH STORY
            </button>
          </div>
          <div className="flex gap-12 mt-2">
            {[
              { value: "500+", label: "Members" },
              { value: "12", label: "Trainers" },
              { value: "8", label: "Years" },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-4xl text-[#D8CFBC]">
                  {stat.value}
                </div>
                <div className="text-[#D8CFBC]/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — 3D tilt */}
        <div
          className="w-1/2 relative flex items-center justify-center overflow-hidden"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const x = (e.clientX - rect.left) / rect.width - 0.5
            const y = (e.clientY - rect.top) / rect.height - 0.5
            setTilt({ x: y * -25, y: x * 25 })
          }}
          onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setIsHovered(false) }}
          onMouseEnter={() => setIsHovered(true)}
        >
          {/* Radial background glow */}
          <div className="absolute w-96 h-96 bg-[radial-gradient(ellipse_at_center,#D8CFBC15,transparent_60%)] blur-3xl" />

          {/* 3D tilt wrapper */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 drop-shadow-[0_30px_60px_rgba(216,207,188,0.15)]"
          >
            <div
              style={{
                transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: isHovered ? "transform 0.08s ease-out" : "transform 0.6s ease-out",
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}
            >
              <motion.div
                animate={{ y: [0, -18, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/image1.png"
                  alt="IRONFORGE Athletes"
                  width={600}
                  height={750}
                  className="object-contain drop-shadow-2xl"
                  priority={true}
                  unoptimized={true}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Dynamic shadow */}
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 rounded-full blur-2xl"
            style={{
              background: "#D8CFBC",
              opacity: 0.15 + Math.abs(tilt.y) * 0.01,
              transform: `translateX(${tilt.y * 3}px) scaleX(${1 + Math.abs(tilt.y) * 0.03})`,
              transition: isHovered ? "all 0.08s ease-out" : "all 0.6s ease-out",
            }}
          />
        </div>
      </div>
    </section>
  )
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="bg-[#11120D] min-h-screen flex items-center">
      <div className="flex w-full">
        {/* LEFT */}
        <div className="w-1/2 px-16 py-24 flex flex-col justify-center gap-6">
          <span className="text-[#D8CFBC] text-sm tracking-[0.3em] uppercase font-medium">ABOUT US</span>
          <BlurTextAnimation
            text="We are not just a gym. We are a movement. A community built on discipline, grit, and the relentless pursuit of greatness."
            fontSize="text-3xl md:text-4xl"
            textColor="text-[#FFFBF4]"
            animationDelay={3000}
          />
          <p className="text-[#D8CFBC]/60 text-base leading-relaxed">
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

        {/* RIGHT — 2×2 image grid */}
        <div className="w-1/2 px-8 py-24 grid grid-cols-2 gap-4 content-center">
          {aboutImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="overflow-hidden rounded-xl"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-48 w-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── GALLERY ─────────────────────────────────────────────────────────────────

function GallerySection() {
  return (
    <section id="gallery" className="bg-[#11120D]">
      <div className="py-20 text-center">
        <h2 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-7xl text-[#FFFBF4]">
          OUR GYM
        </h2>
        <p className="text-[#D8CFBC]/60 mt-2 tracking-widest text-sm uppercase">
          Scroll to explore our world-class facility
        </p>
      </div>
      <ZoomParallax images={galleryImages} />
    </section>
  )
}

// ─── TRAINERS ────────────────────────────────────────────────────────────────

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
    <section id="trainers" ref={sectionRef} className="bg-[#11120D]">
      <div className="text-center py-16 px-8">
        <span className="text-[#D8CFBC] text-sm tracking-[0.3em] uppercase">Meet The Team</span>
        <h2 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-6xl text-[#FFFBF4] mt-2">
          YOUR COACHES
        </h2>
      </div>

      <div className="flex">
        {/* LEFT — sticky trainer image */}
        <div className="w-1/2 sticky top-0 h-screen flex flex-col items-center justify-center bg-[#11120D] overflow-hidden">
          <div
            className="absolute inset-0 transition-all duration-700"
            style={{ background: "radial-gradient(ellipse at center, #56544920, transparent 70%)" }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrainer}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="relative z-10 flex flex-col items-center"
            >
              <img
                src={trainers[activeTrainer].photo}
                alt={trainers[activeTrainer].name}
                className="w-80 h-96 object-cover object-top rounded-2xl"
                style={{ boxShadow: "0 40px 80px rgba(0,0,0,0.6)" }}
              />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 px-4 py-1 border border-[#D8CFBC]/40 text-[#D8CFBC] text-xs tracking-[0.3em] uppercase rounded-full"
              >
                {trainers[activeTrainer].tag}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="absolute bottom-12 flex gap-2">
            {trainers.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === activeTrainer ? "24px" : "6px",
                  height: "6px",
                  background: i === activeTrainer ? "#D8CFBC" : "#565449",
                }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — scrollable cards */}
        <div className="w-1/2 flex flex-col">
          {trainers.map((trainer, i) => (
            <div
              key={trainer.name}
              ref={(el) => { trainerRefs.current[i] = el }}
              className="min-h-screen flex items-center px-12 py-16"
            >
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col gap-6"
              >
                <span className="text-[#565449] text-xs tracking-[0.4em] uppercase font-medium">
                  0{i + 1} / 0{trainers.length}
                </span>
                <h3
                  style={{ fontFamily: "'Bebas Neue', cursive" }}
                  className="text-6xl text-[#FFFBF4] leading-none"
                >
                  {trainer.name}
                </h3>
                <p className="text-[#D8CFBC] text-lg font-light">{trainer.specialty}</p>
                <div className="border-l-2 border-[#D8CFBC]/30 pl-4">
                  <p className="text-[#FFFBF4]/80 text-sm leading-relaxed">
                    <span className="text-[#D8CFBC] font-medium">Best for: </span>
                    {trainer.best}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm text-[#D8CFBC]/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D8CFBC]" />
                    {trainer.achievement}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#D8CFBC]/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D8CFBC]" />
                    {trainer.sessions}
                  </div>
                </div>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="self-start px-6 py-3 border border-[#D8CFBC]/40 text-[#D8CFBC] text-sm tracking-widest uppercase hover:bg-[#D8CFBC] hover:text-[#11120D] transition-all duration-300"
                >
                  Book Session
                </button>
              </motion.div>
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
    <section id="pricing" className="bg-[#11120D] py-24">
      <div className="text-center mb-4">
        <h2 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-6xl text-[#FFFBF4]">
          CHOOSE YOUR PLAN
        </h2>
        <p className="text-[#D8CFBC]/60 mt-4">No contracts. No hidden fees. Just results.</p>
      </div>
      <div className="flex gap-6 justify-center mt-16 flex-wrap px-8 items-center">
        {pricingPlans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className={`rounded-3xl p-8 w-80 flex flex-col ${
              plan.popular
                ? "bg-[#D8CFBC] text-[#11120D] scale-105"
                : "bg-[#1a1b16] border border-[#565449]/40 text-[#FFFBF4]"
            }`}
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
              <span style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-6xl">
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
                  : "bg-[#D8CFBC] text-[#11120D] hover:bg-[#c8bfac]"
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
    <section id="testimonials" className="bg-[#11120D] py-24">
      <div className="text-center mb-16">
        <h2 style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-5xl text-[#FFFBF4]">
          WHAT OUR MEMBERS SAY
        </h2>
        <p className="text-[#D8CFBC]/60 mt-4">Real results from real people.</p>
      </div>
      <div
        className="flex gap-6 justify-center px-8 max-h-[740px] overflow-hidden"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
        }}
      >
        <TestimonialsColumn testimonials={col1} duration={15} />
        <TestimonialsColumn testimonials={col2} duration={19} />
        <TestimonialsColumn testimonials={col3} duration={17} />
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer id="contact" className="bg-[#0a0b08] py-12">
      <div className="flex flex-col items-center gap-6">
        <span style={{ fontFamily: "'Bebas Neue', cursive" }} className="text-5xl text-[#D8CFBC]">
          IRONFORGE
        </span>
        <p className="text-[#D8CFBC]/60 text-sm">Forge your limits. Every day.</p>
        <div className="flex gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(sectionIds[link])}
              className="text-[#D8CFBC]/60 text-sm cursor-pointer bg-transparent border-none p-0"
            >
              <TextRoll className="text-sm text-[#D8CFBC]/60">{link}</TextRoll>
            </button>
          ))}
        </div>
        <hr className="border-[#565449]/40 w-full max-w-2xl" />
        <div className="flex gap-4 text-[#565449] text-xs flex-wrap justify-center">
          <span>© 2024 IRONFORGE. All rights reserved.</span>
          <span>|</span>
          <a href="#" className="hover:text-[#D8CFBC] transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-[#D8CFBC] transition-colors">Terms</a>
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
