/**
 * Content Store - Editable text content for the website
 *
 * All text content is stored as flat key-value pairs with fieldId keys.
 * This file is updated by the worker when inline edits are saved.
 *
 * Uses .ts file instead of .json for proper Vite HMR support.
 */

export default {
  // Navigation
  'site.name': 'LUMINA',
  'nav.home': 'Home',
  'nav.gallery': 'Gallery',
  'nav.about': 'About',
  'nav.services': 'Services',
  'nav.contact': 'Contact',

  // Hero Section
  'hero.title': 'Capturing Moments',
  'hero.subtitle': 'Professional photography portfolio showcasing stunning visuals.',
  'hero.cta': 'View Gallery',

  // Home - Specialties & Clients
  'home.categories.label': 'Specialties',
  'home.categories.title': 'Editorial, Portrait, and Commercial work with a cinematic edge.',
  'home.categories.description1':
    'From intimate portraits to expansive campaign work, every frame is crafted with intention, precision, and an obsession with light.',
  'home.categories.description2':
    'Available for commissions worldwide, collaborating with artists, brands, and agencies who value thoughtful visual storytelling.',
  'home.categories.chip1': 'Editorial',
  'home.categories.chip2': 'Portraits',
  'home.categories.chip3': 'Campaigns',
  'home.categories.chip4': 'Lookbooks',

  'home.clients.label': 'Selected Clients',
  'home.clients.text':
    'Trusted by brands, publications, and artists who care deeply about how their stories are seen.',
  'home.clients.item1': 'Nordic Lines',
  'home.clients.item2': 'Horizon Studio',
  'home.clients.item3': 'Parallel',
  'home.clients.item4': 'Aurora',

  // Home - Services Section
  'home.services.title': 'Services & Expertise',
  'home.services.subtitle': 'Comprehensive photography services tailored to bring your vision to life with artistic excellence',
  'home.services.service1.title': 'Portrait Photography',
  'home.services.service1.description': 'Professional headshots, lifestyle portraits, and personal branding photography that captures your unique personality',
  'home.services.service1.cta': 'Learn More →',
  'home.services.service2.title': 'Commercial Photography',
  'home.services.service2.description': 'Product photography, brand campaigns, and commercial imagery that drives engagement and sales',
  'home.services.service2.cta': 'Learn More →',
  'home.services.service3.title': 'Event Photography',
  'home.services.service3.description': 'Wedding, corporate events, and special occasions captured with artistic flair and attention to detail',
  'home.services.service3.cta': 'Learn More →',

  // Home - Recent Work Gallery
  'home.recent.title': 'Recent Work',
  'home.recent.subtitle': 'Explore my latest photography projects and creative collaborations',
  'home.recent.cta': 'View Full Gallery',
  'home.recent.image1.title': 'Urban Dreams',
  'home.recent.image1.category': 'Fashion',
  'home.recent.image2.title': 'Natural Light',
  'home.recent.image2.category': 'Portrait',
  'home.recent.image3.title': 'City Stories',
  'home.recent.image3.category': 'Street',
  'home.recent.image4.title': 'Minimal Moments',
  'home.recent.image4.category': 'Fine Art',

  // Home - Testimonials
  'home.testimonials.title': 'Client Testimonials',
  'home.testimonials.subtitle': 'What clients say about working with me',
  'home.testimonials.review1': 'Absolutely stunning work! The attention to detail and artistic vision exceeded all our expectations. Every image tells a story.',
  'home.testimonials.client1.name': 'Sarah Johnson',
  'home.testimonials.client1.company': 'Creative Agency',
  'home.testimonials.review2': 'Working with this photographer transformed our brand imagery. The results were beyond anything we could have imagined.',
  'home.testimonials.client2.name': 'Michael Chen',
  'home.testimonials.client2.company': 'Tech Startup',
  'home.testimonials.review3': 'Incredible talent and professionalism. The photos captured the essence of our event perfectly. Highly recommended!',
  'home.testimonials.client3.name': 'Emma Williams',
  'home.testimonials.client3.company': 'Event Planner',

  // Home - Booking CTA
  'home.booking.title': 'Ready to Create Something Amazing?',
  'home.booking.subtitle': "Let's discuss your photography project and bring your vision to life",
  'home.booking.cta1': 'Book a Session',
  'home.booking.cta2': 'View Services',

  // About
  'about.label': 'The Artist',
  'about.title': 'Obsessed with light, shadow, and the spaces in between.',
  'about.bio':
    'I am a visual storyteller based in the Pacific Northwest. My work is grounded in the belief that every moment holds a quiet dignity waiting to be seen. With over a decade of experience, I approach every shoot with a blend of technical precision and artistic intuition.',
  'about.cta1': 'Get In Touch',
  'about.cta2': 'View Work',

  // About - Philosophy
  'about.philosophy.title': 'My Philosophy',
  'about.philosophy.value1.title': 'Authenticity',
  'about.philosophy.value1.description': 'Capturing genuine moments and emotions rather than staged perfection',
  'about.philosophy.value2.title': 'Artistry',
  'about.philosophy.value2.description': 'Bringing creative vision and technical excellence to every frame',
  'about.philosophy.value3.title': 'Connection',
  'about.philosophy.value3.description': 'Building trust and rapport to capture the true essence of subjects',

  // About - Equipment
  'about.equipment.title': 'Professional Equipment',
  'about.equipment.subtitle': 'State-of-the-art gear to ensure exceptional quality in every shot',
  'about.equipment.item1.title': 'Cameras',
  'about.equipment.item1.description': 'Sony A7R IV, Canon R5',
  'about.equipment.item2.title': 'Lenses',
  'about.equipment.item2.description': 'Prime 35mm, 85mm, 70-200mm',
  'about.equipment.item3.title': 'Lighting',
  'about.equipment.item3.description': 'Profoto, Godox, Natural light',
  'about.equipment.item4.title': 'Post-Production',
  'about.equipment.item4.description': 'Capture One, Photoshop',

  // About - Timeline
  'about.timeline.title': 'Journey',
  'about.timeline.subtitle': 'The path that led to where I am today',
  'about.timeline.item1.year': '2014',
  'about.timeline.item1.description': 'Picked up a camera on a borrowed 35mm body and never really put it down',
  'about.timeline.item2.year': '2018',
  'about.timeline.item2.description': 'First international assignment, discovering how light behaves in unfamiliar cities',
  'about.timeline.item3.year': '2023',
  'about.timeline.item3.description': 'Building a body of work focused on honest portraiture and quiet, cinematic spaces',

  // About - Awards
  'about.awards.title': 'Recognition & Awards',
  'about.awards.subtitle': 'Honored to be recognized by industry peers',
  'about.awards.item1.title': 'Photography Awards',
  'about.awards.item1.description': 'International Photography Awards 2022',
  'about.awards.item2.title': 'Editorial Excellence',
  'about.awards.item2.description': 'Magazine Photographer of the Year 2023',
  'about.awards.item3.title': 'Client Choice',
  'about.awards.item3.description': 'Top Rated Photographer 2024',

  // About - Personal
  'about.personal.title': 'Beyond the Camera',
  'about.personal.description1': 'When I\'m not behind the lens, you\'ll find me exploring the Pacific Northwest trails, experimenting with film photography, or curating music playlists that inspire my visual work.',
  'about.personal.description2': 'I believe in continuous learning and regularly attend workshops, collaborate with other artists, and push the boundaries of my craft to bring fresh perspectives to every project.',
  'about.personal.hobby1.title': 'Hobbies',
  'about.personal.hobby1.description': 'Hiking, Film Photography, Music',
  'about.personal.hobby2.title': 'Inspiration',
  'about.personal.hobby2.description': 'Nature, Cinema, Art Galleries',

  'about.stat.years': '10+',
  'about.stat.yearsLabel': 'Years Shooting',
  'about.stat.projects': '300+',
  'about.stat.projectsLabel': 'Projects Documented',
  'about.stat.cities': '20',
  'about.stat.citiesLabel': 'Cities Worked In',

  'about.timeline.label': 'A Quiet Timeline',
  'about.timeline.item1':
    '2014 — Picked up a camera on a borrowed 35mm body and never really put it down.',
  'about.timeline.item2':
    '2018 — First international assignment, discovering how light behaves in unfamiliar cities.',
  'about.timeline.item3':
    '2023 — Building a body of work focused on honest portraiture and quiet, cinematic spaces.',

  // Services
  'services.label': 'Services & Investment',
  'services.title': 'Crafting Your Visual Legacy',
  'services.subtitle':
    'Tailored photography experiences designed to meet your unique needs and exceed expectations.',

  'services.process.label': 'The Approach',
  'services.process.title': 'A considered, collaborative way of working.',
  'services.process.step1':
    'Before we ever pick up a camera, we spend time understanding your story, your audience, and how you want your images to feel.',
  'services.process.step2':
    'On set, we create a calm, intentional atmosphere that leaves room for spontaneity, honest moments, and small details.',
  'services.process.step3':
    'After the shoot, every selected frame is carefully graded and refined to preserve texture, tone, and a timeless quality.',
  'services.process.step4':
    'You receive a cohesive collection of images ready for print, web, and social, along with clear licensing for how they can be used.',

  // Gallery
  'gallery.title': 'Selected Works',
  'gallery.subtitle':
    'A curation of moments frozen in time, exploring the beauty of light, shadow, and human emotion.',

  'gallery.note.categories':
    'The work here spans editorial, portrait, fashion, and quiet landscape studies. Each series is designed to live both on screen and in print.',
  'gallery.note.commissions':
    'Looking for something specific? Commissions and long-form projects are available on request.',

  // Contact
  'contact.label': 'Get in Touch',
  'contact.title': "Let's Create Together",
  'contact.description':
    'Available for freelance projects, commercial shoots, and creative collaborations worldwide.',

  'contact.faq.label1': 'Response Time',
  'contact.faq.answer1':
    'All inquiries are answered within 2–3 business days. For last-minute shoots, please mention your date in the subject line.',
  'contact.faq.label2': 'Booking Details',
  'contact.faq.answer2':
    'A non-refundable retainer is required to secure your date, with the remaining balance due on or before the day of the shoot.',
  'contact.faq.label3': 'Travel',
  'contact.faq.answer3':
    'Available for travel worldwide. Travel fees are quoted based on location, duration, and production requirements.',

  // Footer
  'footer.tagline': "Capturing life's most beautiful moments.",
  'footer.copyright': '© 2025 Lumina Photography. All rights reserved.',
} as Record<string, string>
