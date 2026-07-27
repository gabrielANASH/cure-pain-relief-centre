import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Services } from '@/components/services'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Benefits } from '@/components/benefits'
import { Appointment } from '@/components/appointment'
import { Contact } from '@/components/contact'
import { Testimonials } from '@/components/testimonials'
import { Faq } from '@/components/faq'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <section id="hero" className="pt-16">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="services">
        <Services />
      </section>
      <section id="why-us">
        <WhyChooseUs />
      </section>
      <section id="benefits">
        <Benefits />
      </section>
      <section id="appointment">
        <Appointment />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="faq">
        <Faq />
      </section>
      <Footer />
    </main>
  )
}
