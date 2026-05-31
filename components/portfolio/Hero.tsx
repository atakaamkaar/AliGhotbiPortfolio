'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, Terminal } from 'lucide-react'

const techBadges = [
  { label: 'Python', color: '#3776AB', bg: 'rgba(55,118,171,0.12)' },
  { label: 'Django', color: '#092E20', bg: 'rgba(9,46,32,0.3)', textColor: '#4ade80' },
  { label: 'FastAPI', color: '#009688', bg: 'rgba(0,150,136,0.12)' },
  { label: 'Docker', color: '#2496ED', bg: 'rgba(36,150,237,0.12)' },
  { label: 'Redis', color: '#DC382D', bg: 'rgba(220,56,45,0.12)' },
  { label: 'PostgreSQL', color: '#336791', bg: 'rgba(51,103,145,0.12)' },
  { label: 'Git', color: '#F05032', bg: 'rgba(240,80,50,0.12)' },
  { label: 'CI/CD', color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
]

const codeLines = [
  { line: 'from fastapi import FastAPI', color: '#94A3B8' },
  { line: 'from redis import Redis', color: '#94A3B8' },
  { line: '', color: '' },
  { line: 'app = FastAPI()', color: '#F8FAFC' },
  { line: 'cache = Redis(host="localhost")', color: '#F8FAFC' },
  { line: '', color: '' },
  { line: '@app.get("/api/users")', color: '#8B5CF6' },
  { line: 'async def get_users():', color: '#60A5FA' },
  { line: '    # Cached response', color: '#64748B' },
  { line: '    data = cache.get("users")', color: '#F8FAFC' },
  { line: '    return {"users": data}', color: '#10B981' },
  { line: '', color: '' },
  { line: '@app.post("/api/auth/otp")', color: '#8B5CF6' },
  { line: 'async def send_otp(phone: str):', color: '#60A5FA' },
  { line: '    # JWT + OTP auth', color: '#64748B' },
  { line: '    token = generate_jwt()', color: '#F8FAFC' },
  { line: '    return {"token": token}', color: '#10B981' },
]

const floatingBadgePositions = [
  { top: '8%', left: '5%', delay: 0 },
  { top: '20%', right: '4%', delay: 0.3 },
  { top: '40%', left: '2%', delay: 0.6 },
  { bottom: '35%', right: '3%', delay: 0.9 },
  { bottom: '20%', left: '6%', delay: 1.2 },
  { top: '60%', right: '6%', delay: 1.5 },
  { bottom: '10%', right: '12%', delay: 1.8 },
  { top: '75%', left: '3%', delay: 2.1 },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Ambient background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-pulse-glow"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full animate-pulse-glow"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
            animationDelay: '1.2s',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,246,0.03) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT: Text Content */}
        <div className="flex flex-col gap-6">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 w-fit"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-success/30 bg-success/5 text-success text-xs font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Available for opportunities
            </div>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-none text-balance">
              <span className="text-foreground">Ali</span>{' '}
              <span className="gradient-text">Ghotbi</span>
            </h1>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2"
          >
            <Terminal size={18} className="text-primary" />
            <span className="text-xl sm:text-2xl text-muted-foreground font-medium font-mono">
              Python Backend Developer
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-foreground/90 font-medium leading-relaxed text-pretty max-w-md"
          >
            Building scalable backend systems, high-performance APIs, and production-ready cloud
            architectures.
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground leading-relaxed text-pretty max-w-md"
          >
            Results-oriented Backend Developer specializing in Python, Django, FastAPI, RESTful
            APIs, Docker, Redis, Celery, and scalable system design.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-all duration-200 glow-blue"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-foreground font-semibold text-sm hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
            >
              View Projects
              <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-4"
          >
            <a
              href="https://github.com/alighotbi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              aria-label="GitHub"
            >
              <div className="p-2 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all">
                <Github size={18} />
              </div>
            </a>
            <a
              href="https://linkedin.com/in/alighotbi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <div className="p-2 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all">
                <Linkedin size={18} />
              </div>
            </a>
            <a
              href="mailto:mraligh95@gmail.com"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <div className="p-2 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all">
                <Mail size={18} />
              </div>
            </a>
            <div className="h-px w-6 bg-border" />
            <span className="text-xs text-muted-foreground font-mono">Tehran, Iran</span>
          </motion.div>
        </div>

        {/* RIGHT: Developer Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:flex items-center justify-center"
        >
          {/* Outer ring */}
          <div className="relative w-[440px] h-[440px]">
            {/* Rotating ring */}
            <div
              className="absolute inset-0 rounded-full border border-primary/10 animate-spin-slow"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 60%, rgba(59,130,246,0.15) 80%, transparent 100%)',
              }}
            />
            <div
              className="absolute inset-6 rounded-full border border-accent/10 animate-counter-spin"
              style={{
                background:
                  'conic-gradient(from 180deg, transparent 60%, rgba(139,92,246,0.1) 80%, transparent 100%)',
              }}
            />

            {/* Code terminal card */}
            <div className="absolute inset-12 rounded-2xl glass border border-primary/15 overflow-hidden flex flex-col">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-xs text-muted-foreground font-mono">main.py</span>
              </div>
              {/* Code lines */}
              <div className="flex-1 px-4 py-3 overflow-hidden">
                <div className="animate-code-scroll">
                  {[...codeLines, ...codeLines].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 mb-1.5">
                      <span className="text-muted-foreground/40 font-mono text-xs w-4 text-right flex-shrink-0">
                        {item.line ? ((i % codeLines.length) + 1) : ''}
                      </span>
                      <span
                        className="font-mono text-xs whitespace-nowrap"
                        style={{ color: item.color || '#64748B' }}
                      >
                        {item.line || '\u00A0'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating tech badges */}
            {techBadges.map((badge, i) => {
              const pos = floatingBadgePositions[i] || { top: '50%', left: '50%', delay: 0 }
              return (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 + (pos.delay || 0) * 0.3 }}
                  className="absolute animate-float"
                  style={{
                    ...pos,
                    animationDelay: `${(pos.delay || 0) * 0.5}s`,
                  }}
                >
                  <div
                    className="px-2.5 py-1 rounded-lg border text-xs font-semibold font-mono whitespace-nowrap"
                    style={{
                      background: badge.bg,
                      borderColor: badge.color + '40',
                      color: badge.textColor || badge.color,
                    }}
                  >
                    {badge.label}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent"
        />
      </motion.div>
    </section>
  )
}
