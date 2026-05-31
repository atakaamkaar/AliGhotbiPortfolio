'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Copy, Check, Send } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('mraligh95@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise((r) => setTimeout(r, 1500))
    setSending(false)
    setSent(true)
    setFormState({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'mraligh95@gmail.com',
      href: 'mailto:mraligh95@gmail.com',
      color: '#3B82F6',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+98 937 918 2504',
      href: 'tel:+989379182504',
      color: '#10B981',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Tehran, Iran',
      href: '#',
      color: '#8B5CF6',
    },
  ]

  return (
    <section id="contact" ref={ref} className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-[0.04]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(59,130,246,1) 0%, rgba(139,92,246,0.5) 40%, transparent 70%)',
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
          <span className="text-primary text-sm font-mono font-medium">07. Contact</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance"
        >
          {"Let's Build Something"}
          <br />
          <span className="gradient-text">Great Together</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-muted-foreground mb-16 max-w-xl"
        >
          Open to full-time opportunities, freelance projects, and technical collaborations.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Contact cards */}
            <div className="flex flex-col gap-3">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="glass rounded-xl p-4 flex items-center gap-4 hover:border-primary/30 transition-all group"
                >
                  <div
                    className="p-2.5 rounded-lg border transition-colors"
                    style={{
                      background: `${item.color}15`,
                      borderColor: `${item.color}30`,
                    }}
                  >
                    <item.icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Copy email */}
            <button
              onClick={copyEmail}
              className="glass rounded-xl p-4 flex items-center gap-3 hover:border-primary/30 transition-all group text-left w-full"
            >
              <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20">
                {copied ? (
                  <Check size={18} className="text-success" />
                ) : (
                  <Copy size={18} className="text-primary" />
                )}
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">Quick Copy</p>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {copied ? 'Copied to clipboard!' : 'Copy email address'}
                </p>
              </div>
            </button>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://github.com/alighotbi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass rounded-xl p-4 flex items-center justify-center gap-2 hover:border-primary/30 hover:bg-primary/5 transition-all group"
              >
                <Github size={20} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  GitHub
                </span>
              </a>
              <a
                href="https://linkedin.com/in/alighotbi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass rounded-xl p-4 flex items-center justify-center gap-2 hover:border-primary/30 hover:bg-primary/5 transition-all group"
              >
                <Linkedin size={20} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  LinkedIn
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 flex flex-col gap-4">
              <h3 className="font-semibold text-foreground mb-1">Send a Message</h3>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs text-muted-foreground font-mono">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full bg-white/5 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs text-muted-foreground font-mono">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs text-muted-foreground font-mono">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending || sent}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-all glow-blue disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sent ? (
                  <>
                    <Check size={16} />
                    Message Sent!
                  </>
                ) : sending ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
