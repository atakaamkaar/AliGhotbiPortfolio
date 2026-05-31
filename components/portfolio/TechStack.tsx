'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const categories = [
  {
    title: 'Backend',
    color: '#3B82F6',
    items: [
      { name: 'Python', icon: '🐍' },
      { name: 'Django', icon: '🌿' },
      { name: 'DRF', icon: '⚙️' },
      { name: 'FastAPI', icon: '⚡' },
    ],
  },
  {
    title: 'Databases',
    color: '#10B981',
    items: [
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MySQL', icon: '🗄️' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'Redis', icon: '🔴' },
    ],
  },
  {
    title: 'DevOps',
    color: '#8B5CF6',
    items: [
      { name: 'Docker', icon: '🐳' },
      { name: 'Git', icon: '🌿' },
      { name: 'CI/CD', icon: '🔄' },
      { name: 'Linux', icon: '🐧' },
    ],
  },
  {
    title: 'Architecture',
    color: '#F59E0B',
    items: [
      { name: 'REST APIs', icon: '🔌' },
      { name: 'Auth Systems', icon: '🔒' },
      { name: 'Caching', icon: '⚡' },
      { name: 'Microservices', icon: '🧩' },
    ],
  },
]

const allTechs = [
  'Python',
  'Django',
  'FastAPI',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Celery',
  'MongoDB',
  'MySQL',
  'Git',
  'REST APIs',
  'JWT',
  'OTP',
  'S3',
  'CI/CD',
  'Linux',
  'Nginx',
  'Zabbix',
]

export default function TechStack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="tech-stack" ref={ref} className="py-24 relative">
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(59,130,246,1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(139,92,246,1) 0%, transparent 50%)',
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
          <span className="text-primary text-sm font-mono font-medium">02. Tech Stack</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance"
        >
          Technologies I Use
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-muted-foreground mb-12 max-w-xl"
        >
          A curated toolkit of battle-tested technologies for building production-grade backend
          systems.
        </motion.p>

        {/* Category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + catIdx * 0.1 }}
              className="glass rounded-2xl p-5 flex flex-col gap-4 hover:border-primary/25 transition-all group"
            >
              {/* Category header */}
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: cat.color }}
                />
                <h3
                  className="text-sm font-semibold font-mono"
                  style={{ color: cat.color }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Tech items */}
              <div className="flex flex-col gap-2.5">
                {cat.items.map((item, itemIdx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.3 + catIdx * 0.1 + itemIdx * 0.05 }}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all cursor-default group/item"
                  >
                    <span className="text-lg select-none" role="img" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="text-sm text-foreground/80 font-medium group-hover/item:text-foreground transition-colors">
                      {item.name}
                    </span>
                    <motion.div
                      className="ml-auto h-0.5 rounded-full"
                      style={{ background: cat.color }}
                      initial={{ width: 0 }}
                      whileHover={{ width: 24 }}
                      transition={{ duration: 0.2 }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scrolling tech ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="overflow-hidden"
        >
          <div className="flex gap-3 w-max">
            {[...allTechs, ...allTechs, ...allTechs].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="px-4 py-2 rounded-lg border border-border glass text-xs font-mono text-muted-foreground whitespace-nowrap hover:border-primary/40 hover:text-primary transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
