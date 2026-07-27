'use client'

import { motion } from 'framer-motion'
import { HeartPulse, Move, Zap, Brain, Droplets, Smile } from 'lucide-react'

const benefits = [
  {
    icon: HeartPulse,
    title: 'Reduces Chronic Pain',
    description: 'Long-lasting relief from persistent pain conditions through targeted therapy.',
  },
  {
    icon: Move,
    title: 'Improves Mobility',
    description: 'Restore range of motion and flexibility for better daily movement.',
  },
  {
    icon: Zap,
    title: 'Faster Recovery',
    description: 'Accelerate healing from injuries, surgeries, and physical trauma.',
  },
  {
    icon: Brain,
    title: 'Stress Relief',
    description: 'Reduce tension and anxiety associated with chronic pain conditions.',
  },
  {
    icon: Droplets,
    title: 'Better Blood Circulation',
    description: 'Improved blood flow promotes healing and overall wellness.',
  },
  {
    icon: Smile,
    title: 'Improved Quality of Life',
    description: 'Return to the activities you love with less pain and more energy.',
  },
]

export function Benefits() {
  return (
    <section className="py-20 px-4 md:px-8 bg-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Benefits of Therapy
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover how professional pain management can transform your life
            and help you achieve lasting wellness.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group flex gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="p-3 rounded-lg bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
