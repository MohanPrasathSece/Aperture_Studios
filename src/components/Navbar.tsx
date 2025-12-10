import React, { useState, useEffect } from 'react';
import { YaText, YaLink } from '@yoamigo/template-base/core/components'
import { Link, useNavigationWithScroll } from '@yoamigo/template-base/core/router'

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { handleNavClick, currentPath } = useNavigationWithScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle navigation - scroll to top and close mobile menu
  const handleNavigation = (href: string) => {
    setIsMobileMenuOpen(false);
    handleNavClick(href);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'py-3 bg-black/90 backdrop-blur-2xl'
        : 'py-5 bg-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={() => handleNavigation('/')} className="group flex items-center gap-3 hover-lift">
          <div className="w-11 h-11 rounded-full border-2 border-white/50 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all duration-300">
            <span className="text-white text-lg font-serif">A</span>
          </div>
          <div>
            <div className="text-lg font-serif tracking-widest text-white">
              <YaText fieldId="site.name">Aperture Studios</YaText>
            </div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-white/60">
              Studio
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          <Link
            href="/"
            onClick={() => handleNavigation('/')}
            className={`px-4 py-2 text-[15px] font-medium transition-all relative ${
              currentPath === '/' 
                ? 'text-white' 
                : 'text-white/80 hover:text-white'
            }`}
          >
            Home
            {currentPath === '/' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white rounded-full"></div>
            )}
          </Link>
          <Link
            href="/about"
            onClick={() => handleNavigation('/about')}
            className={`px-4 py-2 text-[15px] font-medium transition-all relative ${
              currentPath === '/about' 
                ? 'text-white' 
                : 'text-white/80 hover:text-white'
            }`}
          >
            About
            {currentPath === '/about' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white rounded-full"></div>
            )}
          </Link>
          <Link
            href="/services"
            onClick={() => handleNavigation('/services')}
            className={`px-4 py-2 text-[15px] font-medium transition-all relative ${
              currentPath === '/services' 
                ? 'text-white' 
                : 'text-white/80 hover:text-white'
            }`}
          >
            Services
            {currentPath === '/services' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white rounded-full"></div>
            )}
          </Link>
          <Link
            href="/gallery"
            onClick={() => handleNavigation('/gallery')}
            className={`px-4 py-2 text-[15px] font-medium transition-all relative ${
              currentPath === '/gallery' 
                ? 'text-white' 
                : 'text-white/80 hover:text-white'
            }`}
          >
            Portfolio
            {currentPath === '/gallery' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white rounded-full"></div>
            )}
          </Link>
          <Link
            href="/contact"
            onClick={() => handleNavigation('/contact')}
            className={`px-4 py-2 text-[15px] font-medium transition-all relative ${
              currentPath === '/contact' 
                ? 'text-white' 
                : 'text-white/80 hover:text-white'
            }`}
          >
            Contact
            {currentPath === '/contact' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white rounded-full"></div>
            )}
          </Link>

          {/* CTA Button - White with Black Text */}
          <Link
            href="/contact"
            onClick={() => handleNavigation('/contact')}
            className="ml-4 px-6 py-2.5 rounded-full btn-white text-[15px] hover-lift"
          >  
            <YaText fieldId="nav.cta">Book Now</YaText>
          </Link>
        </div>

        {/* Mobile Menu Button - Modern Hamburger */}
        <button
          className="lg:hidden relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`h-0.5 w-full bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`h-0.5 w-full bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`h-0.5 w-full bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu - Modern Minimal */}
      <div 
        className={`lg:hidden fixed inset-0 top-0 transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div className="absolute inset-0 bg-black/98 backdrop-blur-3xl"></div>

        {/* Close Button */}
        <button
          className="absolute top-5 right-6 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all z-50"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close menu"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative h-full flex flex-col items-center justify-center gap-1 px-6" onClick={(e) => e.stopPropagation()}>
          <Link
            href="/"
            onClick={() => handleNavigation('/')}
            className={`w-full max-w-xs text-center py-4 text-2xl font-serif transition-all hover-lift rounded-lg hover:bg-white/5 relative ${
              currentPath === '/' 
                ? 'text-white' 
                : 'text-white/70 hover:text-white/70'
            }`}
          >
            Home
            {currentPath === '/' && (
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
            )}
          </Link>
          <Link
            href="/about"
            onClick={() => handleNavigation('/about')}
            className={`w-full max-w-xs text-center py-4 text-2xl font-serif transition-all hover-lift rounded-lg hover:bg-white/5 relative ${
              currentPath === '/about' 
                ? 'text-white' 
                : 'text-white/70 hover:text-white/70'
            }`}
          >
            About
            {currentPath === '/about' && (
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
            )}
          </Link>
          <Link
            href="/services"
            onClick={() => handleNavigation('/services')}
            className={`w-full max-w-xs text-center py-4 text-2xl font-serif transition-all hover-lift rounded-lg hover:bg-white/5 relative ${
              currentPath === '/services' 
                ? 'text-white' 
                : 'text-white/70 hover:text-white/70'
            }`}
          >
            Services
            {currentPath === '/services' && (
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
            )}
          </Link>
          <Link
            href="/gallery"
            onClick={() => handleNavigation('/gallery')}
            className={`w-full max-w-xs text-center py-4 text-2xl font-serif transition-all hover-lift rounded-lg hover:bg-white/5 relative ${
              currentPath === '/gallery' 
                ? 'text-white' 
                : 'text-white/70 hover:text-white/70'
            }`}
          >
            Portfolio
            {currentPath === '/gallery' && (
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
            )}
          </Link>
          <Link
            href="/contact"
            onClick={() => handleNavigation('/contact')}
            className={`w-full max-w-xs text-center py-4 text-2xl font-serif transition-all hover-lift rounded-lg hover:bg-white/5 relative ${
              currentPath === '/contact' 
                ? 'text-white' 
                : 'text-white/70 hover:text-white/70'
            }`}
          >
            Contact
            {currentPath === '/contact' && (
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
            )}
          </Link>

          <div className="w-16 h-px bg-white/20 my-4"></div>

          {/* CTA Button */}
          <Link
            href="/contact"
            onClick={() => handleNavigation('/contact')}
            className="w-full max-w-xs text-center px-10 py-4 rounded-full btn-white text-lg"
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  )
}
