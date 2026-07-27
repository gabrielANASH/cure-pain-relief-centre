'use client'

import { motion } from 'framer-motion'
import { Diamond, Share2, Camera, Send, Link } from 'lucide-react'

export function Footer() {
  const year = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Treatments',
      links: ['Acupuncture', 'Dry Needling', 'Cupping Therapy', 'Physiotherapy'],
    },
    {
      title: 'Services',
      links: ['Pain Management', 'Sports Rehab', 'Neck & Back Pain', 'Joint Pain'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Why Choose Us', 'Benefits', 'Testimonials'],
    },
    {
      title: 'Support',
      links: ['FAQ', 'Contact Us', 'Book Appointment', 'Privacy Policy'],
    },
  ]

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <Diamond className="h-6 w-6" />
              <span className="text-lg font-bold">Cure Relief</span>
            </div>
            <p className="text-sm text-background/70 leading-relaxed">
              Professional pain relief and rehabilitation services for a
              healthier, pain-free life.
            </p>
          </motion.div>

          {footerSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold text-background mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-background/70 hover:text-background transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-background/70">
              <p>&copy; {year} Cure Pain Relief Centre. All rights reserved.</p>
              <div className="flex gap-6 mt-3">
                <a href="#" className="hover:text-background transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-background transition-colors">
                  Privacy Policy
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-background/20 hover:bg-background/30 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-background/20 hover:bg-background/30 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Camera className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-background/20 hover:bg-background/30 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-background/20 hover:bg-background/30 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Link className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
