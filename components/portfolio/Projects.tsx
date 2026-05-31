'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, ExternalLink, Shield, Zap, Database, Container, Search, ArrowRight } from 'lucide-react'
import Image from 'next/image'

const features = [
  { icon: Shield, label: 'JWT Authentication', color: '#3B82F6' },
  { icon: Zap, label: 'OTP Verification', color: '#8B5CF6' },
  { icon: Database, label: 'Redis Integration', color: '#10B981' },
  { icon: Container, label: 'Docker Deployment', color: '#F59E0B' },
  { icon: Search, label: 'Advanced Search', color: '#EC4899' },
  { icon: ArrowRight, label: 'CRUD Operations', color: '#06B6D4' },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" ref={ref} className="py-24 relative">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,1) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-8 bg-primary" />
          <span className="text-primary text-sm font-mono font-medium">04. Projects</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance"
        >
          Featured Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-muted-foreground mb-16 max-w-xl"
        >
          Production-grade applications showcasing scalable architecture and modern backend
          engineering.
        </motion.p>

        {/* Featured project - Wall */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="glass rounded-3xl overflow-hidden border border-primary/15 hover:border-primary/30 transition-all duration-300 group"
        >
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative overflow-hidden bg-card min-h-[280px] lg:min-h-auto">
              <Image
                src="/wall-project.png"
                alt="Wall Project — Django REST API Architecture"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20 lg:to-card/60" />
              {/* Floating badges on image */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-mono font-semibold backdrop-blur-sm">
                  Production Ready
                </span>
                <span className="px-2.5 py-1 rounded-full bg-success/15 border border-success/30 text-success text-xs font-mono font-semibold backdrop-blur-sm">
                  Open Source
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-10 flex flex-col gap-5">
              {/* Header */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <span className="font-mono text-primary text-xs font-bold">W</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Wall Project</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm text-pretty">
                  A production-ready Django REST Framework backend platform featuring phone-number
                  authentication, OTP verification, JWT authentication, Redis caching, permissions,
                  Docker deployment, advanced search, and scalable API architecture.
                </p>
              </div>

              {/* Features grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {features.map((f) => (
                  <div
                    key={f.label}
                    className="flex items-center gap-2 p-2.5 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 transition-all group/feat"
                  >
                    <f.icon size={14} style={{ color: f.color }} className="flex-shrink-0" />
                    <span className="text-xs text-muted-foreground group-hover/feat:text-foreground transition-colors leading-tight">
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div>
                <p className="text-xs text-muted-foreground mb-2 font-mono uppercase tracking-wider">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Django',
                    'DRF',
                    'Redis',
                    'JWT',
                    'Docker',
                    'PostgreSQL',
                    'Celery',
                    'REST API',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg border border-border text-xs font-mono text-muted-foreground hover:border-primary/40 hover:text-primary transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-3 mt-auto pt-2">
                <a
                  href="https://github.com/alighotbi/wall"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-all glow-blue"
                >
                  <Github size={16} />
                  View on GitHub
                </a>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all">
                  <ExternalLink size={16} />
                  Live Demo
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* More projects teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <a
            href="https://github.com/alighotbi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            View all projects on GitHub
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
