'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone, Mail, Check } from 'lucide-react'

const trustBadges = [
  'Personalized Treatment Plans',
  'Experienced Therapists',
  'Same-Day Consultation',
  'Friendly Support',
]

export function Appointment() {
  return (
    <section className="py-20 px-4 md:px-8 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Start Your Journey to a{' '}
            <span className="text-primary">Pain-Free Life</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
            Book your consultation in seconds. Reach out via WhatsApp, phone, or
            email — we respond within hours, not days.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="https://wa.me/15551234567"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-xl bg-success hover:bg-success/90 text-white text-base font-semibold transition-all shadow-[0_4px_14px_rgb(16,185,129,0.25)] hover:shadow-[0_6px_20px_rgb(16,185,129,0.35)] hover:-translate-y-0.5 w-full sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp Appointment
          </a>

          <a
            href="tel:+15551234567"
            className="inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-xl border border-border bg-background hover:bg-muted text-foreground text-base font-semibold transition-all hover:-translate-y-0.5 w-full sm:w-auto"
          >
            <Phone className="h-5 w-5 text-primary" />
            Call Now
          </a>

          <a
            href="mailto:info@curerelief.com"
            className="inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-xl border border-border bg-background hover:bg-muted text-foreground text-base font-semibold transition-all hover:-translate-y-0.5 w-full sm:w-auto"
          >
            <Mail className="h-5 w-5 text-primary" />
            Email Us
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {trustBadges.map((badge, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                <Check className="h-3 w-3 text-primary" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
