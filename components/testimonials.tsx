'use client'

import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useRef } from 'react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Chronic Pain Patient',
    treatment: 'Physiotherapy',
    content:
      'The care I received at Cure Pain Relief Centre transformed my life. After months of chronic back pain, their personalized treatment plan helped me regain my mobility and confidence.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Sports Injury Patient',
    treatment: 'Sports Rehabilitation',
    content:
      'Professional, compassionate, and effective. The sports rehabilitation program got me back on the field in record time. I cannot recommend them enough.',
    rating: 5,
  },
  {
    name: 'Emma Rodriguez',
    role: 'Post-Surgery Patient',
    treatment: 'Pain Management',
    content:
      'After my knee surgery, the pain management team created a recovery plan that worked wonders. I was walking normally again within weeks.',
    rating: 5,
  },
  {
    name: 'James Wilson',
    role: 'Neck Pain Patient',
    treatment: 'Acupuncture',
    content:
      'Outstanding service from start to finish. The acupuncture treatments for my chronic neck pain have been life-changing. I sleep better and feel more relaxed.',
    rating: 5,
  },
  {
    name: 'Lisa Thompson',
    role: 'Joint Pain Patient',
    treatment: 'Dry Needling',
    content:
      'I was skeptical about dry needling at first, but the results speak for themselves. My shoulder pain has reduced dramatically after just a few sessions.',
    rating: 5,
  },
  {
    name: 'David Park',
    role: 'Back Pain Patient',
    treatment: 'Cupping Therapy',
    content:
      'The cupping therapy sessions combined with physiotherapy gave me relief I had not found elsewhere. The team truly cares about their patients.',
    rating: 5,
  },
]

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
      setTimeout(checkScroll, 400)
    }
  }

  return (
    <section className="py-20 px-4 md:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Patient Testimonials
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Hear from our satisfied patients about their recovery journey
              with us.
            </p>
          </div>
          <div className="flex gap-2 mt-6 md:mt-0">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="h-10 w-10 rounded-full border border-border bg-card flex items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="h-10 w-10 rounded-full border border-border bg-card flex items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="min-w-[300px] md:min-w-[320px] snap-start p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-semibold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.treatment}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
