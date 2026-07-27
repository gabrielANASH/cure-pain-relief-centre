'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { HeroCarousel } from '@/components/ui/skiper54'

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-20 px-4 md:px-8 bg-gradient-to-b from-background via-background to-accent/5">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-[45%_55%] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-medium text-accent mb-4"
          >
            Welcome to
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="block"
            >
              Cure Pain
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="block text-primary"
            >
              Relief Centre.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg"
          >
            Expert pain relief and rehabilitation care. Personalized treatments
            to help you live pain-free and regain your quality of life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
              onClick={() => scrollTo('appointment')}
            >
              Book Appointment
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-primary border-border hover:bg-primary/5"
              onClick={() => scrollTo('contact')}
            >
              Contact Us <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <HeroCarousel />
        </motion.div>
      </div>
    </section>
  )
}
