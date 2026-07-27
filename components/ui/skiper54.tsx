"use client"

import Autoplay from "embla-carousel-autoplay"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import React, { useCallback, useEffect, useState } from "react"

import { cn } from "@/lib/utils"
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"

interface HeroCarouselProps {
  className?: string
}

const slides = [
  {
    src: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=600&fit=crop",
    alt: "Doctor consultation with patient",
  },
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop",
    alt: "Acupuncture treatment session",
  },
  {
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
    alt: "Physiotherapy rehabilitation",
  },
  {
    src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop",
    alt: "Modern clinic interior",
  },
  {
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop",
    alt: "Pain relief therapy",
  },
]

export function HeroCarousel({ className }: HeroCarouselProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = useCallback(() => api?.scrollNext(), [api])

  return (
    <div className={cn("relative w-full", className)}>
      <Carousel
        setApi={setApi}
        className="w-full"
        opts={{ loop: true, slidesToScroll: 1 }}
        plugins={[
          Autoplay({
            delay: 4500,
            stopOnInteraction: true,
            stopOnMouseEnter: true,
          }),
        ]}
      >
        <CarouselContent className="flex h-[320px] md:h-[380px] lg:h-[420px] w-full">
          {slides.map((img, index) => (
            <CarouselItem
              key={index}
              className="relative flex h-full w-full basis-full items-center justify-center"
            >
              <motion.div
                initial={false}
                animate={{
                  clipPath:
                    current !== index
                      ? "inset(15% 0 15% 0 round 2rem)"
                      : "inset(0 0 0 0 round 2rem)",
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="h-full w-full overflow-hidden rounded-3xl"
              >
                <div className="relative h-full w-full border border-border shadow-[0_8px_30px_rgb(37,99,235,0.12)]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="flex items-center justify-between w-full mt-4">
          <button
            aria-label="Previous slide"
            onClick={scrollPrev}
            className="h-9 w-9 rounded-full border border-border bg-white shadow-[0_2px_8px_rgb(37,99,235,0.1)] flex items-center justify-center transition-colors hover:bg-surface"
          >
            <ChevronLeft className="h-4 w-4 text-primary" />
          </button>

          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: slides.length }).map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  "h-2 w-2 cursor-pointer rounded-full transition-all duration-300",
                  current === index ? "bg-primary w-4" : "bg-border"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            aria-label="Next slide"
            onClick={scrollNext}
            className="h-9 w-9 rounded-full border border-border bg-white shadow-[0_2px_8px_rgb(37,99,235,0.1)] flex items-center justify-center transition-colors hover:bg-surface"
          >
            <ChevronRight className="h-4 w-4 text-primary" />
          </button>
        </div>
      </Carousel>
    </div>
  )
}
