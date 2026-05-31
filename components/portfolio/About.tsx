'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Database, Cloud, Zap } from 'lucide-react'

const stats = [
  { label: 'Years of Experience', value: 3, suffix: '+' },
  { label: 'Projects Built', value: 20, suffix: '+' },
  { label: 'Technologies Used', value: 15, suffix: '+' },
  { label: 'Companies Worked With', value: 3, suffix: '' },
]

const highlights = [
  {
    icon: Code2,
    title: 'Backend Engineering',
    desc: 'Django, FastAPI, DRF — building robust, maintainable server-side systems.',
  },
  {
    icon: Database,
    title: 'Data & Caching',
    desc: 'PostgreSQL, Redis, MongoDB — designing high-throughput data layers.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'Docker, CI/CD, S3 — deploying production-ready containerized applications.',
  },
  {
    icon: Zap,
    title: 'API Design',
    desc: 'RESTful APIs, JWT Auth, OTP — crafting secure, performant interfaces.',
  },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.span
      ref={ref}
      className="text-4xl font-bold gradient-text"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3 }}
      >
        {inView ? (
          <motion.span>
            <CountUp target={value} />
            {suffix}
          </motion.span>
        ) : (
          '0' + suffix
        )}
      </motion.span>
    </motion.span>
  )
}

function CountUp({ target }: { target: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(nodeRef, { once: true })

  return (
    <motion.span
      ref={nodeRef}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
    >
      <motion.span
        initial={0}
        animate={inView ? target : 0}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        onUpdate={(latest) => {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(latest as number).toString()
          }
        }}
      >
        0
      </motion.span>
    </motion.span>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-8 bg-primary" />
          <span className="text-primary text-sm font-mono font-medium">01. About</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance"
        >
          About Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="glass rounded-2xl p-6 flex flex-col gap-4">
              <p className="text-foreground/90 leading-relaxed text-pretty">
                Ali Ghotbi is a backend developer focused on designing scalable web applications,
                optimizing system performance, and building production-ready APIs.
              </p>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                With hands-on experience across fintech and social platforms, he specializes in
                building authentication systems, integrating cloud storage, and designing
                microservice-friendly architectures that scale under real-world conditions.
              </p>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Passionate about clean code, developer experience, and the intersection of
                performance and maintainability.
              </p>
            </div>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2">
              {[
                'Django',
                'Django REST Framework',
                'FastAPI',
                'Docker',
                'Redis',
                'Celery',
                'PostgreSQL',
                'MongoDB',
                'JWT Auth',
                'OTP',
                'S3 Storage',
                'CI/CD',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border border-border text-xs font-mono text-muted-foreground hover:border-primary/40 hover:text-primary transition-all cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Highlights grid */}
          <div className="flex flex-col gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass rounded-xl p-4 flex items-start gap-4 hover:border-primary/25 transition-all group"
              >
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/15 transition-colors flex-shrink-0">
                  <item.icon size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:border-primary/25 transition-all"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="text-muted-foreground text-sm mt-2 leading-tight">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
