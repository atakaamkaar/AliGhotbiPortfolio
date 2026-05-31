'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skills = [
  { name: 'Backend Development', level: 95, color: '#3B82F6' },
  { name: 'Python', level: 95, color: '#3776AB' },
  { name: 'Django', level: 95, color: '#10B981' },
  { name: 'REST APIs', level: 95, color: '#3B82F6' },
  { name: 'FastAPI', level: 90, color: '#009688' },
  { name: 'Docker', level: 90, color: '#2496ED' },
  { name: 'Redis', level: 90, color: '#DC382D' },
  { name: 'Git', level: 92, color: '#F05032' },
  { name: 'CI/CD', level: 85, color: '#8B5CF6' },
  { name: 'PostgreSQL', level: 88, color: '#336791' },
]

function SkillBar({ skill, index, inView }: { skill: typeof skills[0]; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.07 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-foreground/90 group-hover:text-foreground transition-colors">
          {skill.name}
        </span>
        <span className="text-xs font-mono font-bold" style={{ color: skill.color }}>
          {skill.level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.07, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-8 bg-primary" />
          <span className="text-primary text-sm font-mono font-medium">06. Skills</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance"
        >
          Technical Skills
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-muted-foreground mb-12 max-w-xl"
        >
          Proficiency levels across the core stack, built through real-world production
          environments.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-6">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} inView={inView} />
          ))}
        </div>

        {/* Radar-style summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 glass rounded-2xl p-6"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { label: 'Avg Proficiency', value: '91%', color: '#3B82F6' },
              { label: 'Core Strength', value: 'Python', color: '#3776AB' },
              { label: 'Specialty', value: 'APIs', color: '#10B981' },
              { label: 'DevOps Score', value: '88%', color: '#8B5CF6' },
            ].map((item) => (
              <div key={item.label}>
                <div
                  className="text-2xl font-bold font-mono mb-1"
                  style={{ color: item.color }}
                >
                  {item.value}
                </div>
                <div className="text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
