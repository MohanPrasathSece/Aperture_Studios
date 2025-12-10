import React, { useState } from 'react';
import { YaText, YaImage } from '@yoamigo/template-base/core/components';
import { Link } from '@yoamigo/template-base/core/router';

export default function ServicesPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const faqs = [
        {
            question: "How far in advance should I book?",
            answer: "For weddings and events, 6-12 months is ideal to secure your date. Portrait sessions can often be scheduled within 2-4 weeks, depending on availability."
        },
        {
            question: "What's your payment structure?",
            answer: "A 30% non-refundable retainer secures your date. The remaining balance is due 7 days before your session or before final delivery of images."
        },
        {
            question: "Do you travel for shoots?",
            answer: "Yes! I'm available for travel worldwide. Travel fees are quoted based on location, duration, and project requirements. All travel arrangements are included in the quote."
        },
        {
            question: "How long until I receive my photos?",
            answer: "Portrait sessions are delivered within 1-2 weeks. Weddings and events within 3-4 weeks. Rush delivery is available for an additional fee."
        },
        {
            question: "Can I print the photos myself?",
            answer: "Yes! All packages include a print release for personal use. Commercial licensing is available for business and brand use cases."
        }
    ];

    return (
        <div className="bg-black min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=2000&q=80"
                        alt=""
                        className="w-full h-full object-cover grayscale opacity-25"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black"></div>
                </div>

                <div className="relative max-w-4xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-3 mb-5">
                        <div className="w-6 h-px bg-white/50"></div>
                        <span className="text-sm tracking-[0.25em] uppercase text-white/60">
                            <YaText fieldId="services.label">Services & Investment</YaText>
                        </span>
                        <div className="w-6 h-px bg-white/50"></div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif text-white mb-5">
                        <YaText fieldId="services.title">Crafting Visual Legacy</YaText>
                    </h1>
                    <p className="text-lg text-white/60 max-w-xl mx-auto">
                        <YaText fieldId="services.subtitle">
                            Tailored photography experiences designed to capture your unique story with artistry and precision.
                        </YaText>
                    </p>
                </div>
            </section>

            {/* Main Services */}
            <section className="px-6 pb-20 bg-black">
                <div className="max-w-7xl mx-auto">
                    {/* Service 1 - Portrait */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20 pb-20 border-b border-white/10">
                        <div className="order-2 lg:order-1">
                            <span className="text-sm tracking-[0.2em] uppercase text-white/40 mb-3 block">01</span>
                            <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">
                                <YaText fieldId="services.portrait.title">Portrait Sessions</YaText>
                            </h2>
                            <p className="text-[15px] text-white/60 leading-relaxed mb-6">
                                <YaText fieldId="services.portrait.description">
                                    Intimate portrait sessions that reveal your authentic self through the masterful interplay of light and shadow. Perfect for individuals, professionals, and creatives.
                                </YaText>
                            </p>

                            <div className="grid grid-cols-3 gap-3 mb-6 p-5 rounded-xl glass">
                                <div className="text-center">
                                    <div className="text-xl font-serif text-white mb-1">2hrs</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Duration</div>
                                </div>
                                <div className="text-center border-x border-white/10">
                                    <div className="text-xl font-serif text-white mb-1">15+</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Images</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-xl font-serif text-white mb-1">1 wk</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Delivery</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">Pre-consultation</span>
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">3 Outfits</span>
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">Retouching</span>
                            </div>

                            <div className="flex items-end justify-between">
                                <div>
                                    <span className="text-sm text-white/50">Starting from</span>
                                    <div className="text-2xl font-serif text-white">$800</div>
                                </div>
                                <Link
                                    href="/contact"
                                    className="px-6 py-3 rounded-full btn-white text-[15px] hover-lift"
                                >
                                    Book Now
                                </Link>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="aspect-[4/5] rounded-xl overflow-hidden glass-card group">
                                <img
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                                    alt="Portrait photography"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Service 2 - Wedding */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20 pb-20 border-b border-white/10">
                        <div>
                            <div className="aspect-[4/5] rounded-xl overflow-hidden glass-card group">
                                <img
                                    src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80"
                                    alt="Wedding photography"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                            </div>
                        </div>
                        <div>
                            <span className="text-sm tracking-[0.2em] uppercase text-white/40 mb-3 block">02</span>
                            <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">
                                <YaText fieldId="services.wedding.title">Wedding Coverage</YaText>
                            </h2>
                            <p className="text-[15px] text-white/60 leading-relaxed mb-6">
                                <YaText fieldId="services.wedding.description">
                                    Documenting your love story with timeless elegance and artistic sensitivity. From intimate elopements to grand celebrations.
                                </YaText>
                            </p>

                            <div className="grid grid-cols-3 gap-3 mb-6 p-5 rounded-xl glass">
                                <div className="text-center">
                                    <div className="text-xl font-serif text-white mb-1">8-10hrs</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Coverage</div>
                                </div>
                                <div className="text-center border-x border-white/10">
                                    <div className="text-xl font-serif text-white mb-1">400+</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Images</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-xl font-serif text-white mb-1">3 wks</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Delivery</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">Second Shooter</span>
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">Engagement</span>
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">Album</span>
                            </div>

                            <div className="flex items-end justify-between">
                                <div>
                                    <span className="text-sm text-white/50">Starting from</span>
                                    <div className="text-2xl font-serif text-white">$3,500</div>
                                </div>
                                <Link
                                    href="/contact"
                                    className="px-6 py-3 rounded-full btn-white text-[15px] hover-lift"
                                >
                                    Book Now
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Service 3 - Commercial */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <div className="order-2 lg:order-1">
                            <span className="text-sm tracking-[0.2em] uppercase text-white/40 mb-3 block">03</span>
                            <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">
                                <YaText fieldId="services.commercial.title">Commercial & Brand</YaText>
                            </h2>
                            <p className="text-[15px] text-white/60 leading-relaxed mb-6">
                                <YaText fieldId="services.commercial.description">
                                    Visual content that elevates your brand identity and tells your story with impact. From product photography to lifestyle campaigns.
                                </YaText>
                            </p>

                            <div className="grid grid-cols-3 gap-3 mb-6 p-5 rounded-xl glass">
                                <div className="text-center">
                                    <div className="text-xl font-serif text-white mb-1">Custom</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Duration</div>
                                </div>
                                <div className="text-center border-x border-white/10">
                                    <div className="text-xl font-serif text-white mb-1">Flexible</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Deliverables</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-xl font-serif text-white mb-1">2-4 wks</div>
                                    <div className="text-[11px] text-white/50 uppercase tracking-wider">Delivery</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">Brand Strategy</span>
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">Products</span>
                                <span className="px-3 py-1.5 rounded-full border border-white/20 text-white/70 text-sm">Licensing</span>
                            </div>

                            <div className="flex items-end justify-between">
                                <div>
                                    <span className="text-sm text-white/50">Pricing</span>
                                    <div className="text-2xl font-serif text-white">Custom Quote</div>
                                </div>
                                <Link
                                    href="/contact"
                                    className="px-6 py-3 rounded-full btn-white text-[15px] hover-lift"
                                >
                                    Get Quote
                                </Link>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="aspect-[4/5] rounded-xl overflow-hidden glass-card group">
                                <img
                                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
                                    alt="Commercial photography"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="px-6 py-20 bg-neutral-950">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="flex items-center justify-center gap-3 mb-2">
                            <div className="w-5 h-px bg-white/50"></div>
                            <span className="text-sm tracking-[0.2em] uppercase text-white/50">The Approach</span>
                            <div className="w-5 h-px bg-white/50"></div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-serif text-white">
                            <YaText fieldId="services.process.title">How We Work</YaText>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                        <div className="group p-6 rounded-xl glass-card text-center">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-4 text-lg font-serif">
                                01
                            </div>
                            <h3 className="text-lg font-serif text-white mb-2">Consultation</h3>
                            <p className="text-[15px] text-white/60">
                                Understanding your vision, story, and goals.
                            </p>
                        </div>

                        <div className="group p-6 rounded-xl glass-card text-center">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-4 text-lg font-serif">
                                02
                            </div>
                            <h3 className="text-lg font-serif text-white mb-2">Planning</h3>
                            <p className="text-[15px] text-white/60">
                                Location, timing, styling—every detail prepared.
                            </p>
                        </div>

                        <div className="group p-6 rounded-xl glass-card text-center">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-4 text-lg font-serif">
                                03
                            </div>
                            <h3 className="text-lg font-serif text-white mb-2">The Session</h3>
                            <p className="text-[15px] text-white/60">
                                A calm atmosphere for authentic moments.
                            </p>
                        </div>

                        <div className="group p-6 rounded-xl glass-card text-center">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-4 text-lg font-serif">
                                04
                            </div>
                            <h3 className="text-lg font-serif text-white mb-2">Delivery</h3>
                            <p className="text-[15px] text-white/60">
                                Curated and retouched images delivered.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section - Accordion Style */}
            <section className="px-6 py-20 bg-black">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="flex items-center justify-center gap-3 mb-2">
                            <div className="w-5 h-px bg-white/50"></div>
                            <span className="text-sm tracking-[0.2em] uppercase text-white/50">FAQ</span>
                            <div className="w-5 h-px bg-white/50"></div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-serif text-white">
                            <YaText fieldId="services.faq.title">Common Questions</YaText>
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`rounded-xl overflow-hidden transition-all duration-300 ${openFaq === index
                                    ? 'bg-white/10 border border-white/20'
                                    : 'bg-white/5 border border-white/10 hover:bg-white/8'
                                    }`}
                            >
                                <button
                                    className="w-full px-6 py-5 flex items-center justify-between text-left"
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                >
                                    <span className="text-[15px] font-medium text-white pr-4">{faq.question}</span>
                                    <span className={`flex-shrink-0 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center transition-transform duration-300 ${openFaq === index ? 'rotate-45 bg-white' : ''}`}>
                                        <svg
                                            className={`w-4 h-4 transition-colors ${openFaq === index ? 'text-black' : 'text-white'}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                                        </svg>
                                    </span>
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-48' : 'max-h-0'}`}>
                                    <div className="px-6 pb-5">
                                        <p className="text-[15px] text-white/60 leading-relaxed">{faq.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-6 py-20 bg-neutral-950">
                <div className="max-w-3xl mx-auto text-center">
                    <div className="p-10 rounded-2xl glass-card">
                        <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
                            <YaText fieldId="services.cta.title">Ready to Begin?</YaText>
                        </h2>
                        <p className="text-[15px] text-white/60 mb-8 max-w-lg mx-auto">
                            <YaText fieldId="services.cta.subtitle">
                                Let's discuss your vision and create something extraordinary together.
                            </YaText>
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block px-8 py-3.5 rounded-full btn-white text-[15px] hover-lift"
                        >
                            <YaText fieldId="services.cta.button">Start a Conversation</YaText>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
