'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const practiceLinks = [
  'Civil Law',
  'Criminal Law',
  'Family Law',
  'Corporate & Business',
  'Property Law',
  'Legal Advisory',
]

export default function Footer() {
  const [currentYear, setCurrentYear] = useState('')

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString())
  }, [])

  return (
    <>
      {/* Sticky WhatsApp */}
      <a
        href="https://api.whatsapp.com/send?phone=+9999999999&text=Hello."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-sticky"
        aria-label="Chat with us on WhatsApp"
      >
        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
          <path className="whatsapp-icon" d="M25.1,49.2c-4.4,0-8.4-1.1-12-3.2L0.5,49.5L4,37.2c-2.1-3.6-3.3-7.8-3.3-12.3c0-13.5,10.9-24.4,24.4-24.4
	c13.5,0,24.4,10.9,24.4,24.4C49.5,38.3,38.6,49.2,25.1,49.2z M25.1,4.5c-11.2,0-20.3,9.1-20.3,20.3c0,4.2,1.3,8.2,3.5,11.4l-2.2,7.8
	l7.9-2.2c3.2,2.1,7,3.3,11.1,3.3c11.2,0,20.3-9.1,20.3-20.3S36.3,4.5,25.1,4.5z M32.8,36.3c-2.7,0.2-7.9-0.9-12.2-4.7
	c-3.1-2.7-7.8-7.9-7.8-12.1c0-2,0.5-4,2.6-5.7c0,0,2.3-1.4,3.2,0.4c0.8,1.8,2,4.9,2,4.9s0.4,0.9-0.3,1.8c-0.7,0.9-1.6,2-1.6,2
	s1.2,5,9.6,8.3c2.5-2.9,2.5-2.9,2.5-2.9s0.2-0.7,1.4-0.1c1.2,0.5,5,2.4,5,2.4S37.9,35.4,32.8,36.3z" />
        </svg>
      </a>

      <footer className="bg-slate-950 text-slate-300">
        {/* Main footer */}
        <div className="container mx-auto px-6 lg:px-12 pt-16 pb-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-yellow-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-slate-900 font-bold text-lg font-serif">JT</span>
                </div>
                <div>
                  <div className="text-white font-bold font-serif leading-tight">Jeejan Thankachan</div>
                  <div className="text-yellow-400/70 text-xs">&amp; Associates</div>
                </div>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
                Expert legal representation in civil and criminal matters. Your justice is our mission — serving
                clients across Kochi and Kerala.
              </p>
              <div className="space-y-2 text-sm text-slate-400">
                <div>Thundathil House, Rail Nagar, Vyttila P.O,</div>
                <div>Kochi – 682019, Kerala, India</div>
                <a href="tel:+919895060434" className="block hover:text-yellow-400 transition-colors mt-3">
                  +91 98950 60434
                </a>
                <a href="tel:+918891006933" className="block hover:text-yellow-400 transition-colors">
                  +91 88910 06933
                </a>
                <a href="mailto:jeejanin@gmail.com" className="block hover:text-yellow-400 transition-colors">
                  jeejanin@gmail.com
                </a>
              </div>
            </div>

            {/* Practice Areas */}
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
                Practice Areas
              </h3>
              <ul className="space-y-3">
                {practiceLinks.map(area => (
                  <li key={area}>
                    <a
                      href="/#practice"
                      className="text-slate-400 text-sm hover:text-yellow-400 transition-colors"
                    >
                      {area}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
                Quick Links
              </h3>
              <ul className="space-y-3 mb-8">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'About Us', href: '/about' },
                  { label: 'Contact', href: '/contact' },
                ].map(l => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-slate-400 text-sm hover:text-yellow-400 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Consultation
              </h3>
              <a
                href="tel:+919895060434"
                className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold text-sm px-5 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 mb-3 w-full justify-center"
              >
                📞 Call Us Now
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=+9999999999&text=Hello."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-semibold text-sm px-5 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 w-full justify-center"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5">
          <div className="container mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-slate-500 text-xs">
              &copy; {currentYear} Jeejan Thankachan &amp; Associates. All rights reserved.
            </p>
            <p className="text-slate-600 text-xs">
              Advocates · Kerala Bar Council · High Court of Kerala
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
