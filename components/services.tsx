'use client'

import { motion } from 'framer-motion'
import { Zap, Stethoscope, Activity, Shield, CircleDot, Grip, Wind, Bone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    icon: CircleDot,
    title: 'Acupuncture',
    description: 'Traditional needle therapy to stimulate healing points and relieve chronic pain naturally.',
    color: 'from-primary/20 to-transparent',
  },
  {
    icon: Zap,
    title: 'Dry Needling',
    description: 'Targeted needle insertion into trigger points to release muscle tension and reduce pain.',
    color: 'from-accent/20 to-transparent',
  },
  {
    icon: Wind,
    title: 'Cupping Therapy',
    description: 'Suction-based therapy to improve blood flow, reduce inflammation, and promote recovery.',
    color: 'from-primary/25 to-transparent',
  },
  {
    icon: Activity,
    title: 'Physiotherapy',
    description: 'Comprehensive physical therapy programs designed to restore mobility and strength.',
    color: 'from-accent/25 to-transparent',
  },
  {
    icon: Stethoscope,
    title: 'Pain Management',
    description: 'Advanced pain relief techniques for chronic and acute pain conditions.',
    color: 'from-primary/20 to-transparent',
  },
  {
    icon: Shield,
    title: 'Sports Injury Rehab',
    description: 'Specialized treatment and prevention strategies for athletes and sports injuries.',
    color: 'from-accent/20 to-transparent',
  },
  {
    icon: Bone,
    title: 'Neck & Back Pain',
    description: 'Targeted therapies for spinal issues, postural problems, and nerve-related pain.',
    color: 'from-primary/25 to-transparent',
  },
  {
    icon: Grip,
    title: 'Joint Pain Treatment',
    description: 'Effective solutions for arthritis, joint stiffness, and mobility limitations.',
    color: 'from-accent/25 to-transparent',
  },
]

export function Services() {
  return (
    <section className="py-20 px-4 md:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Our Treatments
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprehensive healthcare solutions tailored to your specific needs
            and recovery goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>

                <div className="relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                  <div className="mb-4 p-3 rounded-lg bg-background w-fit">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4 flex-1">
                    {service.description}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:text-primary hover:bg-primary/5 w-fit p-0 h-auto"
                  >
                    Learn More <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
