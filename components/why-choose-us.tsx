'use client'

import { motion } from 'framer-motion'
import { Award, Target, Pill, Wrench, DollarSign, Home, MapPin, Star } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Certified Professionals',
    description: 'Licensed and experienced therapists with advanced certifications in pain management.',
  },
  {
    icon: Target,
    title: 'Personalized Plans',
    description: 'Custom treatment plans designed specifically for your condition and recovery goals.',
  },
  {
    icon: Pill,
    title: 'Drug-Free Relief',
    description: 'Natural, non-invasive treatment approaches that address the root cause of pain.',
  },
  {
    icon: Wrench,
    title: 'Modern Equipment',
    description: 'State-of-the-art facilities and latest therapeutic equipment for optimal results.',
  },
  {
    icon: DollarSign,
    title: 'Affordable Care',
    description: 'Competitive pricing with flexible payment options to make quality care accessible.',
  },
  {
    icon: Home,
    title: 'Comfortable Environment',
    description: 'A calming, welcoming clinic designed to make your healing journey relaxing.',
  },
  {
    icon: MapPin,
    title: 'Convenient Location',
    description: 'Easy access with ample parking, located in the heart of the medical district.',
  },
  {
    icon: Star,
    title: 'Trusted by Patients',
    description: 'Thousands of satisfied patients recommend our services to friends and family.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We are committed to providing the highest standard of care with a
            focus on your comfort, recovery, and long-term wellbeing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="flex flex-col h-full p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors duration-300">
                  <div className="mb-4 p-3 rounded-lg bg-accent/10 w-fit group-hover:bg-primary/10 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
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
