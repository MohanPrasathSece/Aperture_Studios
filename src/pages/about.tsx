import React from 'react';
import { YaText, YaImage } from '@yoamigo/template-base/core/components';
import { Link } from '@yoamigo/template-base/core/router';

export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="w-full h-full object-cover grayscale opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-5 h-px bg-white/50"></div>
                <span className="text-sm tracking-[0.2em] uppercase text-white/50">
                  <YaText fieldId="about.label">The Photographer</YaText>
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-5">
                <span className="block font-light italic mb-1">
                  <YaText fieldId="about.hero.title1">Where Light</YaText>
                </span>
                <span className="block">
                  <YaText fieldId="about.hero.title2">Meets Vision</YaText>
                </span>
              </h1>

              <p className="text-lg text-white/60 leading-relaxed mb-6">
                <YaText fieldId="about.bio">
                  I'm Alexander Reeves—a visual storyteller dedicated to the art of capturing what words cannot express. For over a decade, I've pursued the perfect interplay of light and shadow, seeking beauty in the spaces between moments.
                </YaText>
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-full btn-white text-[15px] hover-lift"
                >
                  <YaText fieldId="about.cta1">Get In Touch</YaText>
                </Link>
                <Link
                  href="/gallery"
                  className="px-6 py-3 rounded-full btn-black text-[15px] hover-lift"
                >
                  <YaText fieldId="about.cta2">View Work</YaText>
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="relative group">
              <div className="aspect-[3/4] rounded-xl overflow-hidden glass-card">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                  alt="Photographer portrait"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-5 -left-5 p-4 rounded-xl glass-strong">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center">
                    <span className="text-base font-serif text-white">15</span>
                  </div>
                  <div>
                    <div className="text-xs text-white/60">Awards</div>
                    <div className="text-white font-medium text-[15px]">Won</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="px-6 py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-5 h-px bg-white/50"></div>
              <span className="text-sm tracking-[0.2em] uppercase text-white/50">Philosophy</span>
              <div className="w-5 h-px bg-white/50"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">
              <YaText fieldId="about.philosophy.title">Guiding Principles</YaText>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Value 1 */}
            <div className="group p-6 rounded-xl glass-card text-center">
              <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-white/20 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-white mb-2">
                <YaText fieldId="about.philosophy.value1.title">Authenticity</YaText>
              </h3>
              <p className="text-[15px] text-white/60 leading-relaxed">
                <YaText fieldId="about.philosophy.value1.description">
                  Genuine moments over manufactured perfection. I capture what is real, raw, and resonant.
                </YaText>
              </p>
            </div>

            {/* Value 2 */}
            <div className="group p-6 rounded-xl glass-card text-center">
              <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-white/20 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-white mb-2">
                <YaText fieldId="about.philosophy.value2.title">Artistry</YaText>
              </h3>
              <p className="text-[15px] text-white/60 leading-relaxed">
                <YaText fieldId="about.philosophy.value2.description">
                  Every frame is composed with intention. Technical mastery serves the vision.
                </YaText>
              </p>
            </div>

            {/* Value 3 */}
            <div className="group p-6 rounded-xl glass-card text-center">
              <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-white/20 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-white mb-2">
                <YaText fieldId="about.philosophy.value3.title">Connection</YaText>
              </h3>
              <p className="text-[15px] text-white/60 leading-relaxed">
                <YaText fieldId="about.philosophy.value3.description">
                  Trust creates space for vulnerability. Vulnerability reveals the soul of the subject.
                </YaText>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-20 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-6 rounded-xl glass-card text-center">
              <div className="text-3xl font-serif text-white mb-1">12+</div>
              <div className="text-xs text-white/50 uppercase tracking-widest">Years</div>
            </div>
            <div className="p-6 rounded-xl glass-card text-center">
              <div className="text-3xl font-serif text-white mb-1">500+</div>
              <div className="text-xs text-white/50 uppercase tracking-widest">Projects</div>
            </div>
            <div className="p-6 rounded-xl glass-card text-center">
              <div className="text-3xl font-serif text-white mb-1">25</div>
              <div className="text-xs text-white/50 uppercase tracking-widest">Cities</div>
            </div>
            <div className="p-6 rounded-xl glass-card text-center">
              <div className="text-3xl font-serif text-white mb-1">15</div>
              <div className="text-xs text-white/50 uppercase tracking-widest">Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="px-6 py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-5 h-px bg-white/50"></div>
              <span className="text-sm tracking-[0.2em] uppercase text-white/50">Equipment</span>
              <div className="w-5 h-px bg-white/50"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white">Tools of Craft</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="group p-6 rounded-xl glass-card">
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-serif text-white mb-1">Camera Bodies</h3>
              <p className="text-[15px] text-white/60">Sony A7R V, Canon R5, Hasselblad</p>
            </div>

            <div className="group p-6 rounded-xl glass-card">
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-serif text-white mb-1">Lenses</h3>
              <p className="text-[15px] text-white/60">35mm f/1.4, 85mm f/1.2, 24-70mm</p>
            </div>

            <div className="group p-6 rounded-xl glass-card">
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-serif text-white mb-1">Lighting</h3>
              <p className="text-[15px] text-white/60">Profoto, Broncolor, Natural Light</p>
            </div>

            <div className="group p-6 rounded-xl glass-card">
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-serif text-white mb-1">Post-Production</h3>
              <p className="text-[15px] text-white/60">Capture One, Lightroom, Photoshop</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="px-6 py-20 bg-black">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-5 h-px bg-white/50"></div>
              <span className="text-sm tracking-[0.2em] uppercase text-white/50">Journey</span>
              <div className="w-5 h-px bg-white/50"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white">The Path</h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-xl glass-card flex gap-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <span className="text-xl font-serif text-white">2012</span>
              </div>
              <div>
                <h3 className="text-lg font-serif text-white mb-1">The Beginning</h3>
                <p className="text-[15px] text-white/60">First camera. First love. The beginning of an endless pursuit of light.</p>
              </div>
            </div>

            <div className="p-5 rounded-xl glass-card flex gap-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <span className="text-xl font-serif text-white">2016</span>
              </div>
              <div>
                <h3 className="text-lg font-serif text-white mb-1">Studio Founded</h3>
                <p className="text-[15px] text-white/60">Aperture Studios founded. The dream became profession.</p>
              </div>
            </div>

            <div className="p-5 rounded-xl glass-card flex gap-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <span className="text-xl font-serif text-white">2020</span>
              </div>
              <div>
                <h3 className="text-lg font-serif text-white mb-1">International</h3>
                <p className="text-[15px] text-white/60">First major awards and global assignments. Recognition across continents.</p>
              </div>
            </div>

            <div className="p-5 rounded-xl glass-card flex gap-5">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white text-black flex items-center justify-center">
                <span className="text-lg font-serif">Now</span>
              </div>
              <div>
                <h3 className="text-lg font-serif text-white mb-1">Today</h3>
                <p className="text-[15px] text-white/60">Still learning. Still growing. Still chasing perfect light.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="px-6 py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="p-10 rounded-2xl glass-card">
            <div className="text-center mb-10">
              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="w-5 h-px bg-white/50"></div>
                <span className="text-sm tracking-[0.2em] uppercase text-white/50">Recognition</span>
                <div className="w-5 h-px bg-white/50"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-white">Awards & Honors</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="group">
                <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-lg font-serif text-white mb-1">IPA Gold Award</h3>
                <p className="text-[15px] text-white/60">International Photography Awards 2023</p>
              </div>

              <div className="group">
                <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-serif text-white mb-1">WPPI First Place</h3>
                <p className="text-[15px] text-white/60">Wedding & Portrait Photography 2024</p>
              </div>

              <div className="group">
                <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-lg font-serif text-white mb-1">Top 100 Photographers</h3>
                <p className="text-[15px] text-white/60">Photography Magazine 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Section */}
      <section className="px-6 py-20 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Images Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="aspect-square rounded-xl overflow-hidden glass-card group">
                  <img
                    src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=80"
                    alt="Nature"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="aspect-[4/5] rounded-xl overflow-hidden glass-card group">
                  <img
                    src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=400&q=80"
                    alt="Adventure"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
              <div className="space-y-3 pt-6">
                <div className="aspect-[4/5] rounded-xl overflow-hidden glass-card group">
                  <img
                    src="https://images.unsplash.com/photo-1470229722913-7c0e2dbaa2e0?auto=format&fit=crop&w=400&q=80"
                    alt="Art"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden glass-card group">
                  <img
                    src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80"
                    alt="Music"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-5 h-px bg-white/50"></div>
                <span className="text-sm tracking-[0.2em] uppercase text-white/50">Beyond Work</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-5">Off The Clock</h2>
              <p className="text-[15px] text-white/60 leading-relaxed mb-5">
                When not behind the camera, I'm exploring mountain trails, experimenting with analog film, or losing myself in music. These pursuits fuel my creativity and bring fresh perspectives.
              </p>
              <p className="text-[15px] text-white/60 leading-relaxed mb-6">
                I believe the best photographs come from photographers who are curious about life beyond their craft. Everything is connected.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-5 rounded-xl glass-card">
                  <div className="w-9 h-9 rounded-lg bg-white/10 mb-3 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                    </svg>
                  </div>
                  <h4 className="text-[15px] font-medium text-white mb-0.5">Adventure</h4>
                  <p className="text-sm text-white/60">Hiking, Travel, Exploration</p>
                </div>
                <div className="p-5 rounded-xl glass-card">
                  <div className="w-9 h-9 rounded-lg bg-white/10 mb-3 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h4 className="text-[15px] font-medium text-white mb-0.5">Inspiration</h4>
                  <p className="text-sm text-white/60">Music, Cinema, Art</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-neutral-950">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-10 rounded-2xl glass-card">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
              <YaText fieldId="about.cta.title">Let's Create Together</YaText>
            </h2>
            <p className="text-[15px] text-white/60 mb-8 max-w-lg mx-auto">
              <YaText fieldId="about.cta.subtitle">
                Ready to bring your vision to life? I'd love to hear your story.
              </YaText>
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full btn-white text-[15px] hover-lift"
              >
                Start a Conversation
              </Link>
              <Link
                href="/gallery"
                className="px-8 py-3.5 rounded-full btn-black text-[15px] hover-lift"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
