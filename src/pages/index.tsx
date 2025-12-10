import React from 'react';
import { YaText, YaImage } from '@yoamigo/template-base/core/components';
import { Link } from '@yoamigo/template-base/core/router';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Background Image - Grayscale with opacity */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="w-full h-full object-cover grayscale opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black"></div>
        </div>

        {/* Floating Images - Grayscale with hover color */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block">
          <div className="absolute top-1/4 left-[6%] w-56 h-72 rounded-xl overflow-hidden opacity-60 transform -rotate-6 border border-white/20 shadow-2xl group">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80"
              alt=""
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="absolute top-1/3 right-[6%] w-48 h-64 rounded-xl overflow-hidden opacity-50 transform rotate-12 border border-white/20 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=80"
              alt=""
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="absolute bottom-1/4 left-[12%] w-40 h-52 rounded-xl overflow-hidden opacity-40 transform rotate-3 border border-white/20 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
              alt=""
              className="w-full h-full object-cover grayscale"
            />
          </div>
        </div>

        {/* Subtle Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-20 text-center">
          {/* Kicker */}
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-white/50"></div>
            <span className="text-sm tracking-[0.25em] uppercase text-white/70">
              <YaText fieldId="hero.kicker">Award-Winning Photography</YaText>
            </span>
            <div className="w-8 h-px bg-white/50"></div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white leading-tight mb-6">
            <span className="block font-light italic mb-1">
              <YaText fieldId="hero.title.line1">Capturing</YaText>
            </span>
            <span className="block">
              <YaText fieldId="hero.title.line2">Timeless Moments</YaText>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-white/70 leading-relaxed max-w-xl mx-auto mb-8">
            <YaText fieldId="hero.subtitle">
              Where light meets shadow, and fleeting moments become eternal. We craft visual narratives that resonate with the soul.
            </YaText>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="/gallery"
              className="px-8 py-3.5 rounded-full btn-white text-[15px] hover-lift"
            >
              <YaText fieldId="hero.cta1">View Portfolio</YaText>
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full btn-black text-[15px] hover-lift"
            >
              <YaText fieldId="hero.cta2">Book a Session</YaText>
            </Link>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-3xl font-serif text-white mb-1">
                <YaText fieldId="hero.stat1.number">500+</YaText>
              </div>
              <div className="text-xs text-white/50 uppercase tracking-widest">
                <YaText fieldId="hero.stat1.label">Projects</YaText>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif text-white mb-1">
                <YaText fieldId="hero.stat2.number">15</YaText>
              </div>
              <div className="text-xs text-white/50 uppercase tracking-widest">
                <YaText fieldId="hero.stat2.label">Awards</YaText>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif text-white mb-1">
                <YaText fieldId="hero.stat3.number">12</YaText>
              </div>
              <div className="text-xs text-white/50 uppercase tracking-widest">
                <YaText fieldId="hero.stat3.label">Years</YaText>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/50 to-white/30"></div>
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        </div>
      </section>

      {/* Featured Projects - Grayscale to Color on Hover */}
      <section className="relative px-6 py-20 bg-black">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-5 h-px bg-white/50"></div>
                <span className="text-sm tracking-[0.2em] uppercase text-white/50">Portfolio</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-white">
                <YaText fieldId="featured.title">Selected Works</YaText>
              </h2>
            </div>
            <Link href="/gallery" className="group flex items-center gap-2 text-white/60 hover:text-white transition-colors text-[15px] hover-lift">
              <span>View All</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Gallery Grid - Grayscale to Color */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Large Feature */}
            <div className="md:col-span-2 md:row-span-2 group relative rounded-xl overflow-hidden glass-card">
              <div className="aspect-[4/3] md:aspect-auto md:h-full">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80"
                  alt="Wedding photography"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs uppercase tracking-wider mb-2">
                  <YaText fieldId="featured.image1.category">Wedding</YaText>
                </span>
                <h3 className="text-xl font-serif text-white">
                  <YaText fieldId="featured.image1.title">Eternal Vows</YaText>
                </h3>
              </div>
            </div>

            {/* Portrait */}
            <div className="group relative rounded-xl overflow-hidden glass-card aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80"
                alt="Portrait photography"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs uppercase tracking-wider mb-2">
                  <YaText fieldId="featured.image2.category">Portrait</YaText>
                </span>
                <h3 className="text-lg font-serif text-white">
                  <YaText fieldId="featured.image2.title">Soul Portraits</YaText>
                </h3>
              </div>
            </div>

            {/* Landscape */}
            <div className="group relative rounded-xl overflow-hidden glass-card aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80"
                alt="Landscape photography"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs uppercase tracking-wider mb-2">
                  <YaText fieldId="featured.image3.category">Nature</YaText>
                </span>
                <h3 className="text-lg font-serif text-white">
                  <YaText fieldId="featured.image3.title">Wild Horizons</YaText>
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative px-6 py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-5 h-px bg-white/50"></div>
              <span className="text-sm tracking-[0.2em] uppercase text-white/50">What We Offer</span>
              <div className="w-5 h-px bg-white/50"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">
              <YaText fieldId="services.title">Our Services</YaText>
            </h2>
            <p className="text-[15px] text-white/60 max-w-lg mx-auto">
              <YaText fieldId="services.subtitle">
                Crafting visual excellence tailored to your unique vision
              </YaText>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Service 1 */}
            <div className="group p-7 rounded-xl glass-card hover-lift">
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-5 group-hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-white mb-2">
                <YaText fieldId="services.service1.title">Portrait Sessions</YaText>
              </h3>
              <p className="text-[15px] text-white/60 mb-5 leading-relaxed">
                <YaText fieldId="services.service1.description">
                  Intimate sessions capturing your authentic self through masterful light and shadow.
                </YaText>
              </p>
              <Link href="/services" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[15px]">
                <span>Learn More</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Service 2 */}
            <div className="group p-7 rounded-xl glass-card hover-lift">
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-5 group-hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-white mb-2">
                <YaText fieldId="services.service2.title">Wedding Coverage</YaText>
              </h3>
              <p className="text-[15px] text-white/60 mb-5 leading-relaxed">
                <YaText fieldId="services.service2.description">
                  Documenting your love story with timeless elegance and artistic sensitivity.
                </YaText>
              </p>
              <Link href="/services" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[15px]">
                <span>Learn More</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Service 3 */}
            <div className="group p-7 rounded-xl glass-card hover-lift">
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-5 group-hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-white mb-2">
                <YaText fieldId="services.service3.title">Commercial Work</YaText>
              </h3>
              <p className="text-[15px] text-white/60 mb-5 leading-relaxed">
                <YaText fieldId="services.service3.description">
                  Elevating your brand through compelling visual narratives that captivate.
                </YaText>
              </p>
              <Link href="/services" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-[15px]">
                <span>Learn More</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="px-6 py-20 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image - Grayscale to Color */}
            <div className="relative group">
              <div className="aspect-[4/5] rounded-xl overflow-hidden glass-card">
                <img
                  src="https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&w=800&q=80"
                  alt="Photographer at work"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-5 -right-5 p-5 rounded-xl glass-strong">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full border-2 border-white/40 flex items-center justify-center">
                    <span className="text-lg font-serif text-white">12+</span>
                  </div>
                  <div>
                    <div className="text-white font-serif text-lg">Years</div>
                    <div className="text-white/60 text-sm">Experience</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-5 h-px bg-white/50"></div>
                <span className="text-sm tracking-[0.2em] uppercase text-white/50">About</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-5">
                <YaText fieldId="about.title">The Art of Seeing</YaText>
              </h2>
              <p className="text-[15px] text-white/60 leading-relaxed mb-6">
                <YaText fieldId="about.description">
                  With over a decade behind the lens, I've dedicated my craft to finding the extraordinary in every frame. My work is a meditation on light, form, and the quiet beauty that exists in moments often overlooked.
                </YaText>
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1.5 rounded-full glass text-white/80 text-sm">Award-Winning</span>
                <span className="px-3 py-1.5 rounded-full glass text-white/80 text-sm">500+ Projects</span>
                <span className="px-3 py-1.5 rounded-full glass text-white/80 text-sm">Worldwide</span>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-black text-[15px] hover-lift"
              >
                <span>Learn More</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Modern Minimal */}
      <section className="relative px-6 py-20 bg-neutral-950 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[140px] animate-pulse"></div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-12 h-px bg-white/50"></div>
              <span className="text-xs tracking-[0.3em] uppercase text-white/60">Testimonials</span>
              <div className="w-12 h-px bg-white/50"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">
              <YaText fieldId="testimonials.title">Trusted Worldwide</YaText>
            </h2>
            <p className="text-[15px] text-white/50 max-w-xl mx-auto">
              <YaText fieldId="testimonials.subtitle">Real stories from real people</YaText>
            </p>
          </div>

          {/* Testimonials Grid - Minimal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Testimonial 1 */}
            <div className="group relative p-8 rounded-2xl glass-card hover-lift hover-glow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-white/20 group-hover:ring-white/40 transition-all">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                    alt="Client"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-base">
                    <YaText fieldId="testimonials.client1.name">Sarah Mitchell</YaText>
                  </h4>
                  <p className="text-white/50 text-sm">
                    <YaText fieldId="testimonials.client1.company">Bride</YaText>
                  </p>
                </div>
              </div>
              <p className="text-[15px] text-white/70 leading-relaxed italic mb-4">
                <YaText fieldId="testimonials.review1">
                  "The photographs exceeded all expectations. Every image is a work of art that perfectly captures our story. Absolutely stunning work!"
                </YaText>
              </p>
              {/* Rating Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="group relative p-8 rounded-2xl glass-card hover-lift hover-glow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-white/20 group-hover:ring-white/40 transition-all">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
                    alt="Client"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-base">
                    <YaText fieldId="testimonials.client2.name">James Wilson</YaText>
                  </h4>
                  <p className="text-white/50 text-sm">
                    <YaText fieldId="testimonials.client2.company">CEO</YaText>
                  </p>
                </div>
              </div>
              <p className="text-[15px] text-white/70 leading-relaxed italic mb-4">
                <YaText fieldId="testimonials.review2">
                  "Exceptional craftsmanship and attention to detail. The artistic vision brought our brand to life in ways we never imagined!"
                </YaText>
              </p>
              {/* Rating Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="group relative p-8 rounded-2xl glass-card hover-lift hover-glow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-white/20 group-hover:ring-white/40 transition-all">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
                    alt="Client"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-base">
                    <YaText fieldId="testimonials.client3.name">Emma Thompson</YaText>
                  </h4>
                  <p className="text-white/50 text-sm">
                    <YaText fieldId="testimonials.client3.company">Model</YaText>
                  </p>
                </div>
              </div>
              <p className="text-[15px] text-white/70 leading-relaxed italic mb-4">
                <YaText fieldId="testimonials.review3">
                  "A true artist with an incredible eye. Made me feel comfortable and the results were beyond anything I imagined. Pure perfection!"
                </YaText>
              </p>
              {/* Rating Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative px-6 py-20 bg-black overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="w-full h-full object-cover grayscale opacity-30"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-5">
            <YaText fieldId="cta.title">Let's Create Together</YaText>
          </h2>
          <p className="text-[15px] text-white/60 mb-8 max-w-xl mx-auto">
            <YaText fieldId="cta.subtitle">
              Ready to transform your vision into timeless imagery? Let's start the conversation.
            </YaText>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full btn-white text-[15px] hover-lift"
            >
              <YaText fieldId="cta.button1">Start a Project</YaText>
            </Link>
            <Link
              href="/gallery"
              className="px-8 py-3.5 rounded-full btn-black text-[15px] hover-lift"
            >
              <YaText fieldId="cta.button2">View Portfolio</YaText>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
