import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Jeejan Thankachan & Associates — a trusted law firm in Kochi, Kerala specialising in civil and criminal matters.',
}

const milestones = [
  { year: '2005', event: 'Enrolled as Advocate, Kerala Bar Council' },
  { year: '2009', event: 'Registered High Court Advocate, High Court of Kerala' },
  { year: '2013', event: 'Established Jeejan Thankachan & Associates' },
  { year: '2018', event: 'Crossed 500 successfully handled cases' },
  { year: '2024', event: '879+ cases handled with 787+ victories' },
]

const values = [
  { icon: '⚖️', title: 'Integrity', desc: 'We uphold the highest standards of professional ethics in every matter we handle.' },
  { icon: '🎯', title: 'Excellence', desc: 'Meticulous preparation and strategic execution define our approach to every case.' },
  { icon: '🤝', title: 'Client-First', desc: 'Every decision is made with your best interests at the forefront.' },
  { icon: '🔒', title: 'Confidentiality', desc: 'Absolute discretion and strict attorney-client privilege in all matters.' },
  { icon: '🏛️', title: 'Justice', desc: 'An unwavering commitment to fairness and the rule of law.' },
  { icon: '📞', title: 'Accessibility', desc: 'Available when you need us — prompt responses and transparent communication.' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 opacity-95" />
        <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-4">About the Firm</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Jeejan Thankachan &amp; Associates
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
            A premier legal practice in Kochi, Kerala — delivering results-driven civil and criminal
            legal representation with unwavering integrity since 2005.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-yellow-600 text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
                Built on Trust &amp; Legal Excellence
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Jeejan Thankachan &amp; Associates was founded with a singular purpose: to deliver
                justice with integrity. Starting as a sole practitioner in 2005, Adv. Jeejan Thankachan
                built the firm through consistent results, personal attention, and a reputation for
                strategic legal brilliance.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Today, the firm serves individuals, families, and businesses across Kochi and Kerala —
                handling complex civil, criminal, family, property, and corporate matters with the same
                dedication that defined its founding. Every client is treated as a priority; every case
                receives the full depth of our legal expertise.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
              >
                Book a Consultation
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '879+', label: 'Cases Handled' },
                { value: '787+', label: 'Cases Won' },
                { value: '15+', label: 'Years Experience' },
                { value: '98%', label: 'Client Satisfaction' },
              ].map(s => (
                <div
                  key={s.label}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center hover:border-yellow-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-4xl font-bold font-serif text-slate-900 mb-2">{s.value}</div>
                  <div className="text-slate-500 text-sm uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="text-yellow-600 text-sm font-semibold uppercase tracking-widest mb-3">Our Values</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
              Principles We Practice By
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map(v => (
              <div key={v.title} className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-yellow-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-slate-900">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">Key Milestones</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-slate-900 font-bold text-xs flex-shrink-0">
                    {m.year}
                  </div>
                  {i < milestones.length - 1 && <div className="w-px flex-1 bg-slate-700 mt-2" />}
                </div>
                <div className="pt-3 pb-8">
                  <p className="text-white font-medium">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Attorney */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-yellow-600 text-sm font-semibold uppercase tracking-widest mb-3">Lead Attorney</p>
            <div className="w-32 h-32 rounded-full bg-slate-900 border-4 border-yellow-400/20 flex items-center justify-center mx-auto mb-6 shadow-xl">
              <span className="text-4xl font-serif font-bold text-yellow-400">JT</span>
            </div>
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Adv. Jeejan Thankachan</h2>
            <p className="text-gray-400 mb-6">B.A. LL.B. · Kerala Bar Council · High Court of Kerala</p>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
              With over 15 years of dedicated practice, Adv. Jeejan Thankachan is a respected voice in
              Kerala&apos;s legal community. His practice spans the Kerala High Court, District Courts, Family
              Courts, and various quasi-judicial bodies. Known for meticulous case preparation and decisive
              courtroom advocacy, he remains personally involved in every matter the firm undertakes.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {['Kerala Bar Council', 'High Court of Kerala', 'Civil Law', 'Criminal Law', 'Family Law', 'Property Law'].map(t => (
                <span key={t} className="bg-slate-50 text-slate-700 text-xs font-medium px-4 py-2 rounded-full border border-slate-200">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-yellow-500">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4">
            Ready to Discuss Your Legal Matter?
          </h2>
          <p className="text-slate-800 mb-8">Your first consultation is free and completely confidential.</p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  )
}
