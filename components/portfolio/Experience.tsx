'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Calendar } from 'lucide-react'

const experiences = [
  {
    company: 'Dotone',
    role: 'Python Backend Developer',
    period: 'Oct 2025 – May 2026',
    type: 'Full-time',
    color: '#3B82F6',
    current: true,
    highlights: [
      'Built and managed core user services for MyDot Platform',
      'Implemented OTP Authentication and JWT Authentication',
      'Developed authorization systems, follow & block features',
      'Optimized CMS database performance with Redis caching',
      'Integrated Google Geolocation API and S3 cloud storage',
    ],
    tags: ['Django', 'Redis', 'JWT', 'OTP', 'S3', 'PostgreSQL'],
  },
  {
    company: 'Vamak Fintech',
    role: 'Python Backend Developer',
    period: 'Apr 2025 – Aug 2025',
    type: 'Full-time',
    color: '#10B981',
    current: false,
    highlights: [
      'Developed 15+ production REST APIs',
      'Improved database performance by ~25%',
      'Built secure authentication systems',
      'Collaborated closely with frontend teams',
      'Supported critical application functionality',
    ],
    tags: ['FastAPI', 'REST APIs', 'PostgreSQL', 'Auth', 'Docker'],
  },
  {
    company: 'TSCO',
    role: 'Network Engineer',
    period: 'Jul 2022 – Aug 2023',
    type: 'Full-time',
    color: '#8B5CF6',
    current: false,
    highlights: [
      'Managed MikroTik and Cisco infrastructure',
      'Monitored systems using Zabbix',
      'Applied network security policies',
      'Improved network reliability and performance',
    ],
    tags: ['MikroTik', 'Cisco', 'Zabbix', 'Network Security', 'Linux'],
  },
  {
    company: 'Hilal Darya Iranian',
    role: 'HelpDesk Specialist',
    period: 'Apr 2021 – Mar 2022',
    type: 'Full-time',
    color: '#F59E0B',
    current: false,
    highlights: [
      'ERP support and user support',
      'Hardware troubleshooting',
      'Documentation management',
      'Layer 1 network support',
    ],
    tags: ['ERP', 'Hardware', 'Networking', 'Documentation'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-8 bg-primary" />
          <span className="text-primary text-sm font-mono font-medium">03. Experience</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance"
        >
          Work Experience
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-muted-foreground mb-16 max-w-xl"
        >
          Building real-world systems across fintech, social platforms, and network infrastructure.
        </motion.p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0

              return (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  className={`relative flex items-start gap-6 lg:gap-0 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 mt-6 z-10">
                    <div
                      className="w-4 h-4 rounded-full border-2 border-background"
                      style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}60` }}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-14 lg:ml-0 w-full lg:w-[calc(50%-2rem)] ${
                      isLeft ? 'lg:pr-8' : 'lg:pl-8'
                    }`}
                  >
                    <div className="glass rounded-2xl p-6 hover:border-primary/25 transition-all group">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg text-foreground">{exp.company}</h3>
                            {exp.current && (
                              <span className="px-2 py-0.5 rounded-full bg-success/10 border border-success/30 text-success text-xs font-medium">
                                Current
                              </span>
                            )}
                          </div>
                          <p
                            className="text-sm font-semibold"
                            style={{ color: exp.color }}
                          >
                            {exp.role}
                          </p>
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar size={12} />
                          <span className="font-mono">{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={12} />
                          <span>Tehran, Iran</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full border border-border text-xs">
                          {exp.type}
                        </span>
                      </div>

                      {/* Highlights */}
                      <ul className="flex flex-col gap-2 mb-4">
                        {exp.highlights.map((h, hi) => (
                          <li key={hi} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <div
                              className="w-1 h-1 rounded-full mt-2 flex-shrink-0"
                              style={{ background: exp.color }}
                            />
                            {h}
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md border border-border text-xs font-mono text-muted-foreground hover:border-primary/40 hover:text-primary transition-all"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
