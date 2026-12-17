"use client"

import { useCallback, useEffect, useMemo, useRef } from "react"
import { useInView } from "framer-motion"

class TextScramble {
  el: HTMLElement
  chars: string
  queue: Array<{ from: string; to: string; start: number; end: number; char?: string }>
  frame: number
  frameRequest: number
  resolve: () => void

  constructor(el: HTMLElement, chars = "!<>-_\\/[]{}—=+*^?#") {
    this.el = el
    this.chars = chars
    this.queue = []
    this.frame = 0
    this.frameRequest = 0
    this.resolve = () => {}
    this.update = this.update.bind(this)
  }

  setText(newText: string) {
    const oldText = this.el.innerText || ""
    const length = Math.max(oldText.length, newText.length)
    const promise = new Promise<void>((resolve) => (this.resolve = resolve))
    this.queue = []
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || ""
      const to = newText[i] || ""
      const start = Math.floor(Math.random() * 40)
      const end = start + Math.floor(Math.random() * 40)
      this.queue.push({ from, to, start, end })
    }
    if (typeof window !== "undefined") {
      cancelAnimationFrame(this.frameRequest)
      this.frame = 0
      this.update()
    }
    return promise
  }

  update() {
    let complete = 0
    if (typeof document === "undefined") return
    const frag = document.createDocumentFragment()
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i]
      if (this.frame >= end) {
        complete++
        frag.appendChild(document.createTextNode(to))
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)]
          this.queue[i].char = char
        }
        const span = document.createElement("span")
        span.setAttribute("data-dud", "1")
        span.textContent = char
        frag.appendChild(span)
      } else {
        frag.appendChild(document.createTextNode(from))
      }
    }
    while (this.el.firstChild) this.el.removeChild(this.el.firstChild)
    this.el.appendChild(frag)
    if (complete === this.queue.length) {
      this.resolve()
    } else {
      this.frameRequest = requestAnimationFrame(this.update)
      this.frame++
    }
  }

  destroy() {
    if (typeof window !== "undefined") {
      cancelAnimationFrame(this.frameRequest)
    }
  }
}

export function RainingLettersHero() {
  const phrases = [
    "POS SYSTEMS",
    "ERP SYSTEMS",
    "AI AGENTS",
    "WEB APPS",
    "E-COMMERCE"
  ]
  const titleFallback = "POS SYSTEMS"
  const charCount = 260
  const characterSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"
  const minFontSizePx = 12
  const maxFontSizePx = 28
  
  // Brand colors
  const idleColor = "#3f3f46" // zinc-700
  const activeColor1 = "#00b4b0" // Teal
  const activeColor2 = "#7bc832" // Lime
  const titleColor = "#FFFFFF"
  const dudColor = "#7bc832"

  const flickerMinActive = 4
  const flickerMaxActive = 12
  const flickerIntervalMs = 60
  const phraseIntervalMs = 2500

  const containerRef = useRef<HTMLElement>(null)
  const inView = useInView(containerRef, { amount: 0.15 })
  const titleRef = useRef<HTMLDivElement>(null)
  const scramblerRef = useRef<TextScramble | null>(null)
  const phraseTimerRef = useRef<number | null>(null)
  const spansRef = useRef<(HTMLSpanElement | null)[]>([])
  const charsRef = useRef<{char: string, xPct: number, yPct: number, speedPctPerFrame: number, isTeal: boolean}[]>([])
  const rafRef = useRef<number | null>(null)
  const flickerTimerRef = useRef<number | null>(null)
  const activeSetRef = useRef<Set<number>>(new Set())

  const makeCharacters = useCallback(() => {
    const count = Math.max(1, Math.floor(charCount))
    const result = []
    for (let i = 0; i < count; i++) {
      const c = characterSet[Math.floor(Math.random() * characterSet.length)] || "A"
      result.push({
        char: c,
        xPct: Math.random() * 100,
        yPct: Math.random() * 100,
        speedPctPerFrame: 0.06 + Math.random() * 0.24,
        isTeal: Math.random() > 0.5 // Randomly assign teal or lime to active characters
      })
    }
    return result
  }, [charCount, characterSet])

  const setSpanActive = useCallback((idx: number, active: boolean) => {
    const el = spansRef.current[idx]
    const ch = charsRef.current[idx]
    if (!el || !ch) return
    
    if (active) {
      const activeColor = ch.isTeal ? activeColor1 : activeColor2
      el.style.color = activeColor
      el.style.opacity = "1"
      el.style.fontWeight = "700"
      el.style.textShadow = `0 0 8px ${activeColor}80, 0 0 14px ${activeColor}40`
    } else {
      el.style.color = idleColor
      el.style.opacity = "0.35"
      el.style.fontWeight = "400"
      el.style.textShadow = "none"
    }
  }, [idleColor])

  const applySpanStaticStyle = useCallback((idx: number) => {
    const el = spansRef.current[idx]
    const ch = charsRef.current[idx]
    if (!el || !ch) return
    const fontSize = Math.max(minFontSizePx, Math.min(maxFontSizePx, minFontSizePx + Math.random() * (maxFontSizePx - minFontSizePx)))
    el.textContent = ch.char
    el.style.position = "absolute"
    el.style.left = `${ch.xPct}%`
    el.style.top = `${ch.yPct}%`
    el.style.transform = "translate(-50%, -50%)"
    el.style.willChange = "transform, top"
    el.style.pointerEvents = "none"
    el.style.userSelect = "none"
    el.style.fontSize = `${fontSize}px`
    el.style.fontFamily = "monospace"
    el.style.lineHeight = "1"
    el.style.transition = "color 0.12s linear, opacity 0.12s linear, text-shadow 0.12s linear"
    setSpanActive(idx, activeSetRef.current.has(idx))
  }, [maxFontSizePx, minFontSizePx, setSpanActive])

  const stopAllTimers = useCallback(() => {
    if (typeof window === "undefined") return
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (flickerTimerRef.current != null) {
      window.clearInterval(flickerTimerRef.current)
      flickerTimerRef.current = null
    }
    if (phraseTimerRef.current != null) {
      window.clearTimeout(phraseTimerRef.current)
      phraseTimerRef.current = null
    }
  }, [])

  useEffect(() => {
    charsRef.current = makeCharacters()
    if (typeof window !== "undefined") {
      requestAnimationFrame(() => {
        for (let i = 0; i < charsRef.current.length; i++) applySpanStaticStyle(i)
      })
    }
  }, [makeCharacters, applySpanStaticStyle])

  useEffect(() => {
    if (!inView) return
    if (typeof window === "undefined") return
    if (!titleRef.current) return
    
    if (!scramblerRef.current) {
      scramblerRef.current = new TextScramble(titleRef.current)
    }
    let counter = 0
    let cancelled = false
    
    const tick = () => {
      if (cancelled) return
      const scrambler = scramblerRef.current
      if (!scrambler) return
      const phrase = phrases[counter] ?? phrases[0]
      scrambler.setText(phrase).then(() => {
        if (typeof window === "undefined") return
        phraseTimerRef.current = window.setTimeout(tick, Math.max(200, phraseIntervalMs))
      }).catch(() => {})
      counter = (counter + 1) % phrases.length
    }
    
    tick()
    
    return () => {
      cancelled = true
      if (phraseTimerRef.current != null) {
        window.clearTimeout(phraseTimerRef.current)
        phraseTimerRef.current = null
      }
    }
  }, [inView, phraseIntervalMs]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => {
      stopAllTimers()
      scramblerRef.current?.destroy?.()
      scramblerRef.current = null
    }
  }, [stopAllTimers])

  useEffect(() => {
    if (!inView) return
    if (typeof window === "undefined") return
    
    const count = charsRef.current.length
    if (count <= 0) return
    
    const minA = Math.max(0, Math.min(count, Math.floor(flickerMinActive)))
    const maxA = Math.max(minA, Math.min(count, Math.floor(flickerMaxActive)))
    const interval = Math.max(16, Math.floor(flickerIntervalMs))
    
    flickerTimerRef.current = window.setInterval(() => {
      const nextActive = new Set<number>()
      const numActive = Math.max(minA, Math.min(maxA, minA + Math.floor(Math.random() * (maxA - minA + 1))))
      
      for (let i = 0; i < numActive; i++) {
        nextActive.add(Math.floor(Math.random() * count))
      }
      
      const prev = activeSetRef.current
      activeSetRef.current = nextActive
      
      prev.forEach((idx) => {
        if (!nextActive.has(idx)) setSpanActive(idx, false)
      })
      nextActive.forEach((idx) => {
        if (!prev.has(idx)) setSpanActive(idx, true)
      })
    }, interval)
    
    return () => {
      if (flickerTimerRef.current != null) {
        window.clearInterval(flickerTimerRef.current)
        flickerTimerRef.current = null
      }
    }
  }, [flickerIntervalMs, flickerMaxActive, flickerMinActive, inView, setSpanActive])

  useEffect(() => {
    if (!inView) return
    if (typeof window === "undefined") return
    
    const loop = () => {
      const chars = charsRef.current
      const spans = spansRef.current
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i]
        const el = spans[i]
        if (!ch || !el) continue
        
        ch.yPct += ch.speedPctPerFrame
        if (ch.yPct >= 105) {
          ch.yPct = -5
          ch.xPct = Math.random() * 100
          ch.char = characterSet[Math.floor(Math.random() * characterSet.length)] || ch.char || "A"
          el.textContent = ch.char
        }
        el.style.top = `${ch.yPct}%`
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    
    rafRef.current = requestAnimationFrame(loop)
    
    return () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [characterSet, inView])

  return (
    <section 
      ref={containerRef} 
      className="relative w-full min-h-[100svh] overflow-hidden flex items-center justify-center"
      aria-labelledby="hero-heading"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 80%, transparent 100%)",
        maskImage: "linear-gradient(to bottom, black 0%, black 80%, transparent 100%)",
      }}
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[28vw] rounded-full"
          style={{ background: "rgba(0,180,176,0.07)", filter: "blur(90px)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[18vw] rounded-full"
          style={{ background: "rgba(123,200,50,0.05)", filter: "blur(70px)", transform: "translate(10%, -50%)" }}
        />
      </div>

      <div className="absolute inset-0 z-10" aria-hidden="true">
        {Array.from({ length: Math.max(1, Math.floor(charCount)) }).map((_, idx) => (
          <span
            key={idx}
            ref={(el) => {
              if (!el) return
              spansRef.current[idx] = el
              if (charsRef.current[idx]) {
                applySpanStaticStyle(idx)
              }
            }}
          />
        ))}
      </div>
      
      <div className="relative z-20 flex flex-col items-center justify-center px-4 pt-28 pb-24">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.2em] whitespace-nowrap text-zinc-300 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7bc832]" aria-hidden="true" />
          Software company in Kandy, Sri Lanka
        </span>

        {/* Decorative rotating word: the real heading is the h1 below */}
        <div
          ref={titleRef}
          aria-hidden="true"
          className="font-brand font-bold uppercase text-[15vw] sm:text-7xl md:text-9xl leading-none text-white text-center select-none whitespace-nowrap"
          style={{ textShadow: "0 0 40px rgba(0,0,0,0.8)" }}
        >
          {titleFallback}
        </div>

        <h1
          id="hero-heading"
          className="mt-5 max-w-3xl text-center text-xl sm:text-2xl md:text-3xl font-semibold text-white drop-shadow-lg"
        >
          POS, ERP &amp; AI systems for businesses in Kandy and across Sri Lanka
        </h1>

        <p className="mt-4 text-zinc-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-medium text-center drop-shadow-lg">
          KandyCoder builds the plug-and-play software your shop, restaurant or business runs on: faster billing, live stock and less paperwork.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
          <a
            href="https://wa.me/94759170323?text=Hi%20KandyCoder%21%20I%27d%20like%20to%20book%20a%20free%20demo."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-xl px-7 text-sm font-bold text-black shadow-lg shadow-[#7bc832]/20 transition-transform hover:scale-[1.03] active:scale-95"
            style={{ background: "linear-gradient(to right, #00b4b0, #7bc832)" }}
          >
            Book a free demo
          </a>
          <a
            href="#services"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-black/40 px-7 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
          >
            See what we build
          </a>
        </div>
      </div>

      <style>{`
        [data-dud="1"] { 
          color: ${dudColor}; 
          opacity: 0.75; 
        }
      `}</style>
    </section>
  )
}
