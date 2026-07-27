'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: 'What conditions do you treat?',
    answer:
      'We treat a wide range of conditions including chronic back and neck pain, sports injuries, arthritis, joint pain, headaches, fibromyalgia, sciatica, and post-surgical recovery. Our team creates personalized treatment plans for each patient.',
  },
  {
    question: 'Is acupuncture painful?',
    answer:
      'Most patients feel minimal discomfort during acupuncture. The needles used are extremely thin — much thinner than injection needles. You may feel a slight tingling or warmth at the insertion point, but the treatment is generally relaxing and well-tolerated.',
  },
  {
    question: 'How many sessions are required?',
    answer:
      'The number of sessions depends on your specific condition and its severity. Acute issues may improve in 3-6 sessions, while chronic conditions might require 8-12 sessions or more. Your therapist will create a treatment plan and review progress regularly.',
  },
  {
    question: 'Do I need an appointment?',
    answer:
      'We recommend booking an appointment to ensure availability. However, we do accept walk-ins based on therapist availability. You can book online through our appointment form or call us directly at (555) 123-4567.',
  },
  {
    question: 'Are treatments safe?',
    answer:
      'Yes, all our treatments are performed by licensed and certified professionals using evidence-based techniques. We follow strict hygiene protocols and use only FDA-approved equipment. Your safety is our top priority.',
  },
  {
    question: 'What should I expect during my first visit?',
    answer:
      'During your first visit, your therapist will conduct a thorough assessment of your condition, discuss your medical history, and perform physical examinations. Based on this, they will create a personalized treatment plan and begin your first session.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about our treatments and services.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
