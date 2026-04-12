'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity'
import Image from 'next/image'

interface Slide {
  title: string
  subtitle: string
  image: any
  imageMobile?: any
  ctaLabel: string
  ctaLink: string
}

interface HeroSectionProps {
  banner?: {
    slides: Slide[]
    autoPlay?: boolean
    interval?: number
  }
}

export default function HeroSection({ banner }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // If no banner is provided or no slides, use fallback
  const slides = banner?.slides && banner.slides.length > 0 ? banner.slides : [
    {
      title: "L'élégance à votre portée",
      subtitle: "Découvrez notre sélection raffinée de prêt-à-porter pour femme, livrés directement à votre porte partout en Algérie.",
      image: null,
      imageMobile: null,
      ctaLabel: "Découvrir la Collection",
      ctaLink: "/nouveautes"
    }
  ]

  const autoPlay = banner?.autoPlay !== false
  const interval = (banner?.interval || 5) * 1000 // Convert to milliseconds

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return

    const timer = setInterval(() => {
      nextSlide()
    }, interval)

    return () => clearInterval(timer)
  }, [currentSlide, autoPlay, interval, slides.length])

  const nextSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setTimeout(() => setIsTransitioning(false), 500)
  }

  const prevSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setTimeout(() => setIsTransitioning(false), 500)
  }

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentSlide) return
    setIsTransitioning(true)
    setCurrentSlide(index)
    setTimeout(() => setIsTransitioning(false), 500)
  }

  const currentSlideData = slides[currentSlide]
  const bannerImage = currentSlideData.imageMobile || currentSlideData.image

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      {bannerImage ? (
        <div className="absolute inset-0">
          <Image 
            src={urlFor(bannerImage).width(1200).height(800).url()} 
            alt={currentSlideData.title}
            fill
            className={`object-cover transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
            priority
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-espresso/50 to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-warm-beige via-blush/30 to-cream" />
      )}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32 w-full">
        <div className="max-w-xl">
          <p 
            key={`label-${currentSlide}`}
            className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-6 animate-fade-up"
          >
            Nouvelle Collection
          </p>
          <h1 
            key={`title-${currentSlide}`}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-cream leading-[1.05] mb-6 animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            {currentSlideData.title}
          </h1>
          <p 
            key={`subtitle-${currentSlide}`}
            className="font-body text-sm sm:text-base text-cream/90 leading-relaxed mb-10 max-w-md animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            {currentSlideData.subtitle}
          </p>
          <div 
            key={`cta-${currentSlide}`}
            className="flex flex-wrap gap-4 animate-fade-up" 
            style={{ animationDelay: '0.3s' }}
          >
            <Link href={currentSlideData.ctaLink || '/nouveautes'} className="btn-primary inline-flex items-center gap-3">
              {currentSlideData.ctaLabel || 'Découvrir'}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all"
            aria-label="Slide précédent"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all"
            aria-label="Slide suivant"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-gold w-8' 
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Aller au slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Bottom decorative strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/40 via-taupe/20 to-gold/40" />
    </section>
  )
}
