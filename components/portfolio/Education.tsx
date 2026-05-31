'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, BookOpen, Award } from 'lucide-react'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" ref={ref} className="py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-8 bg-primary" />
          <span className="text-primary text-sm font-mono font-medium">05. Education</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-foreground mb-12 text-balance"
        >
          Education
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="glass rounded-2xl p-8 hover:border-primary/25 transition-all group">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              {/* Icon */}
              <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 group-hover:bg-primary/15 transition-colors flex-shrink-0">
                <GraduationCap size={28} className="text-primary" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold text-foreground">
                    Tehran North Branch Azad University
                  </h3>
                  <span className="px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono">
                    2019 – 2024
                  </span>
                </div>

                <p className="text-accent font-semibold mb-4">
                  Bachelor of Computer Engineering
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <BookOpen size={14} className="text-primary" />
                    <span>Computer Engineering</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award size={14} className="text-primary" />
                    <span>B.Sc. Degree</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    'Algorithms',
                    'Data Structures',
                    'Operating Systems',
                    'Networks',
                    'Databases',
                    'Software Engineering',
                  ].map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded-lg border border-border text-xs font-mono text-muted-foreground hover:border-primary/40 hover:text-primary transition-all"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
