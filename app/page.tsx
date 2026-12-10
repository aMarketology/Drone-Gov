'use client'

import Image from 'next/image'
import Link from 'next/link'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import HomeHero from './components/HomeHero'

export default function Home() {
  return (
    <div className="bg-white text-gray-900">
      <Navigation />
      
      <HomeHero />

      {/* === GROUP 3 + PRODUCTS + SOLUTIONS + CUSTOMIZATION === */}
      <section className="py-20 bg-[#f2f2f2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="w-16 h-1 bg-[#ee3124] mb-6"></div>
              <h2 className="text-4xl font-light text-[#414042] mb-6">A Group 3 UAS built for long-range ISR.</h2>
              <p className="text-lg text-[#414042] leading-relaxed mb-4">
                Group 3 is the DoD classification for unmanned aircraft over 55 lbs and under 1,320 lbs, flying below 18,000 ft MSL at under 250 knots. The Resolute Eagle delivers up to 1,000 nm of range and 21 hours of endurance at 350 lbs MTOW, with no runway required.
              </p>
              <Link href="/learn/group-3-uas" className="text-[#ee3124] font-semibold hover:underline">What is Group 3? →</Link>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              {[
                ['1,000 nm', 'Max range'],
                ['21 hrs', 'Max endurance'],
                ['350 lbs', 'MTOW'],
                ['80 lbs', 'Tested bay payload'],
              ].map(([v, l]) => (
                <div key={l} className="bg-white rounded-lg p-6 shadow-sm">
                  <p className="text-3xl font-bold text-[#ee3124]">{v}</p>
                  <p className="mt-1 text-sm uppercase tracking-wider text-[#414042]">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              { t: 'Products', d: 'Resolute Eagle specs, payloads, radios and accessories.', h: '/products' },
              { t: 'Solutions', d: 'Maritime domain awareness, long-range ISR and more.', h: '/solutions' },
              { t: 'Custom Integration', d: 'We integrate customer-requested payloads.', h: '/integration' },
            ].map((c) => (
              <Link key={c.h} href={c.h} className="group bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition">
                <div className="w-12 h-1 bg-[#ee3124] mb-4"></div>
                <h3 className="text-2xl font-light text-[#414042] mb-3">{c.t}</h3>
                <p className="text-[#414042] mb-4">{c.d}</p>
                <span className="text-[#ee3124] font-semibold">Explore →</span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* === VIDEO SECTION === */}
      <section className="relative h-[60vh] min-h-[500px] bg-black">
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="https://github.com/aMarketology/Drone-Gov/releases/download/1.00/Consolidated.video.Kenneth.Burger.mp4" type="video/mp4" />
        </video>
      </section>

      {/* === COMPANY INTRO + SPECIFICATIONS + CORPORATE HEADQUARTERS === */}
      <section className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Column - Specifications */}
            <div>
          {/* Company intro */}
              <div className="hidden lg:block mb-12 pb-12 border-b border-gray-200">
                <div className="w-16 h-1 bg-[#ee3124] mb-6"></div>
                <h2 className="text-4xl font-light text-[#414042] mb-8">
                  Resolute ISR delivers the tactical air layer for persistent, decision-quality intelligence.
                </h2>
                <p className="text-lg text-[#414042] leading-relaxed">
                  Resolute ISR is a tactical ISR systems company built around the Resolute Eagle UAS, a runway-independent Group 3 aircraft designed for maritime, expeditionary, homeland security, and defense missions. The company delivers more than an aircraft: it provides payload integration, operators, sustainment, communications, logistics, and mission support to generate ISR as a service. In a market moving toward layered, AI-enabled intelligence architectures, Resolute Eagle provides the tactical air node that connects sensors, communications, and decision-making at the edge.
                </p>
              </div>

              <div className="w-16 h-1 bg-[#323232] mb-6"></div>
              <h2 className="text-4xl font-light text-[#414042] mb-8">
                An unmanned drone with unique features.
              </h2>
              
              <div className="space-y-3 text-[#414042] mb-8">
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Wingspan:</span>
                  <span>18.2 ft.</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Aircraft Length:</span>
                  <span>9.5 ft.</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Engine Power:</span>
                  <span>33 Hp.</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Empty Weight:</span>
                  <span>215 lbs.</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Max. Take-Off Weight (MTOW):</span>
                  <span>350 lbs.</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Max. Payload Power:</span>
                  <span>2,500 watts total power, 2,000 watts available for payloads</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Fuselage Capacity:</span>
                  <span>1,842 cubic in</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Aft of Radio Stack:</span>
                  <span>192 cubic in</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="font-semibold min-w-[200px]">Wing Hard Points:</span>
                  <span>Four hard points, 2 under each wing</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-transparent border-2 border-[#414042] rounded-full font-semibold text-[#414042] hover:bg-[#414042] hover:text-white transition-all duration-300 uppercase tracking-wider text-sm whitespace-nowrap"
                >
                  Explore Products
                </Link>
                <a
                  href="/OV-1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-transparent border-2 border-[#ee3124] rounded-full font-semibold text-[#ee3124] hover:bg-[#ee3124] hover:text-white transition-all duration-300 uppercase tracking-wider text-sm whitespace-nowrap"
                >
                  View OV-1
                </a>
              </div>
            </div>

            {/* Right Column - Corporate Headquarters (taller, more detail) */}
            <div className="bg-[#f2f2f2] p-10 lg:p-12 rounded-lg flex flex-col">
              <div className="w-16 h-1 bg-[#ee3124] mb-6"></div>
              <h2 className="text-3xl font-light text-[#414042] mb-8 uppercase tracking-wide">
                Corporate Headquarters
              </h2>

              <address className="not-italic space-y-1 text-[#414042] mb-4">
                <p className="text-2xl font-semibold">4100 Lambert Drive</p>
                <p className="text-2xl font-semibold">Howell, MI 48855</p>
              </address>
              <p className="text-3xl font-bold text-[#ee3124] mb-6">
                <a href="tel:+18558802233" className="hover:text-[#d12b1f] transition">855-880-2233</a>
              </p>

              <div className="relative h-56 rounded-lg overflow-hidden shadow-sm bg-gray-200 mb-6">
                <iframe
                  title="Resolute ISR headquarters map: 4100 Lambert Drive, Howell, MI"
                  src="https://www.google.com/maps?q=4100+Lambert+Drive,+Howell,+MI+48855&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=4100+Lambert+Drive,+Howell,+MI+48855"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ee3124] font-semibold hover:underline mb-6"
              >
                Get Directions →
              </a>

              <div className="space-y-3 mb-6 text-[#414042]">
                <p className="text-lg font-semibold">How can we help?</p>
                {[
                  { t: 'Sales & Quotes', d: 'Aircraft, payloads and ground stations', h: '/contact' },
                  { t: 'Custom Integration', d: 'Bring your own payload', h: '/integration' },
                  { t: 'Training & Support', d: 'Training, spares and maintenance', h: '/products#support' },
                ].map((c) => (
                  <Link key={c.t} href={c.h} className="block border-l-4 border-[#ee3124] bg-white px-4 py-3 hover:bg-gray-50 transition">
                    <span className="font-semibold">{c.t}</span>
                    <span className="block text-sm text-gray-600">{c.d}</span>
                  </Link>
                ))}
              </div>

              <div className="py-6 border-t border-b border-gray-300 mb-6">
                <h3 className="text-xl font-semibold text-[#414042] mb-3">Part of the Heligroup Holdings Family</h3>
                <div className="flex flex-wrap items-center gap-3 text-base">
                  <a href="https://helimaxaviation.com/" target="_blank" rel="noopener noreferrer" className="text-[#ee3124] hover:text-[#d12b1f] transition font-medium">Helimax Aviation</a>
                  <span className="text-gray-400">•</span>
                  <a href="https://chiaviation.com/" target="_blank" rel="noopener noreferrer" className="text-[#ee3124] hover:text-[#d12b1f] transition font-medium">CHI Aviation</a>
                  <span className="text-gray-400">•</span>
                  <a href="https://xrdi.com/" target="_blank" rel="noopener noreferrer" className="text-[#ee3124] hover:text-[#d12b1f] transition font-medium">XRDI</a>
                </div>
              </div>

              <div className="mb-8">
                <p className="text-lg font-semibold text-[#414042] mb-1">Serving ISR Missions Globally</p>
                <p className="text-base text-gray-600">From our Michigan headquarters to operations worldwide</p>
              </div>

              <Link href="/contact" className="mt-auto inline-flex items-center justify-center px-10 py-4 bg-[#ee3124] rounded-full font-semibold text-white hover:bg-[#d12b1f] transition-all duration-300 uppercase tracking-wider text-sm shadow-lg hover:shadow-xl w-full">
                Contact Us
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* === CUSTOM PAYLOAD + ON TARGET BANNER === */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-[#414042] text-white rounded-lg p-10 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0 md:divide-x md:divide-white/15">
            <div className="text-center md:px-10">
              <h2 className="text-3xl md:text-4xl font-light mb-4">Your payload. Our aircraft.</h2>
              <p className="text-lg text-gray-200 max-w-xl mx-auto mb-8">
                Our engineers integrate customer-requested payloads on a modular architecture, based on your size, weight and power requirements.
              </p>
              <Link href="/integration" className="inline-flex px-10 py-4 bg-[#ee3124] rounded-full font-semibold text-white hover:bg-[#d12b1f] transition uppercase tracking-wider text-sm">
                Submit Payload Specs
              </Link>
            </div>
            <div className="text-center md:px-10">
              <h2 className="text-3xl md:text-4xl font-light mb-4 uppercase tracking-wide">On Target, Always</h2>
              <p className="text-lg text-gray-200 max-w-xl mx-auto mb-8">
                We build a capability that keeps the war fighter safe and provide crucial information at critical times.
              </p>
              <Link
                href="/Resolute_Eagle_Capabilities_Sheet-2.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white rounded-full font-semibold text-white hover:bg-white hover:text-[#414042] transition-all duration-300 uppercase tracking-wider text-sm"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download Capabilities Briefing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
