import React, { useState } from 'react';
import { YaText, YaImage } from '@yoamigo/template-base/core/components';
import { Link } from '@yoamigo/template-base/core/router';

const categories = ['All', 'Portrait', 'Wedding', 'Fashion', 'Nature', 'Commercial'];

const galleryImages = [
  { id: 1, category: 'Portrait', title: 'Ethereal Gaze', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80' },
  { id: 2, category: 'Wedding', title: 'Eternal Vows', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80' },
  { id: 3, category: 'Fashion', title: 'Avant Garde', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80' },
  { id: 4, category: 'Nature', title: 'Misty Mountains', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80' },
  { id: 5, category: 'Portrait', title: 'Urban Spirit', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
  { id: 6, category: 'Commercial', title: 'Brand Vision', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80' },
  { id: 7, category: 'Wedding', title: 'First Dance', image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80' },
  { id: 8, category: 'Fashion', title: 'Monochrome', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80' },
  { id: 9, category: 'Nature', title: 'Golden Hour', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=600&q=80' },
  { id: 10, category: 'Portrait', title: 'Raw Emotion', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80' },
  { id: 11, category: 'Commercial', title: 'Product Story', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80' },
  { id: 12, category: 'Fashion', title: 'Elegance', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80' },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-6 h-px bg-white/50"></div>
            <span className="text-sm tracking-[0.25em] uppercase text-white/60">Portfolio</span>
            <div className="w-6 h-px bg-white/50"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-5">
            <YaText fieldId="gallery.title">Selected Works</YaText>
          </h1>
          <p className="text-lg text-white/60 max-w-xl mx-auto">
            <YaText fieldId="gallery.subtitle">
              A curated collection of moments frozen in time, exploring light, shadow, and human emotion.
            </YaText>
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="px-6 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-[15px] font-medium transition-all duration-300 ${activeCategory === category
                  ? 'bg-white text-black'
                  : 'border border-white/30 text-white/70 hover:text-white hover:border-white/50'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid - Grayscale to Color */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-xl cursor-pointer glass-card aspect-[3/4]"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.image}
                  alt={image.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-end text-center p-5">
                  <span className="text-white/70 text-xs uppercase tracking-widest mb-1">
                    {image.category}
                  </span>
                  <h3 className="text-lg font-serif text-white">
                    {image.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-16 max-w-2xl mx-auto text-center space-y-3">
            <p className="text-[15px] text-white/50">
              <YaText fieldId="gallery.note.categories">
                This collection spans editorial, portrait, fashion, and landscape work. Each image is crafted to live both on screen and in print.
              </YaText>
            </p>
            <p className="text-[15px] text-white/50">
              <YaText fieldId="gallery.note.commissions">
                Looking for something specific? Custom commissions and projects are available on request.
              </YaText>
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-neutral-950">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-10 rounded-2xl glass-card">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
              <YaText fieldId="gallery.cta.title">Like What You See?</YaText>
            </h2>
            <p className="text-[15px] text-white/60 mb-8 max-w-lg mx-auto">
              <YaText fieldId="gallery.cta.subtitle">
                Let's create something beautiful together. Book a session and bring your vision to life.
              </YaText>
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full btn-white text-[15px] hover-lift"
              >
                <YaText fieldId="gallery.cta.button1">Book a Session</YaText>
              </Link>
              <Link
                href="/services"
                className="px-8 py-3.5 rounded-full btn-black text-[15px] hover-lift"
              >
                <YaText fieldId="gallery.cta.button2">View Services</YaText>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors z-10"
            onClick={() => setSelectedImage(null)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div
            className="max-w-4xl max-h-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-xl overflow-hidden border border-white/10">
              <img
                src={selectedImage.image.replace('w=600', 'w=1200')}
                alt={selectedImage.title}
                className="max-h-[75vh] object-contain"
              />
            </div>
            <div className="mt-5 text-center">
              <span className="text-white/50 text-sm uppercase tracking-widest block mb-1">
                {selectedImage.category}
              </span>
              <h3 className="text-xl font-serif text-white">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
