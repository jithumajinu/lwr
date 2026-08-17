import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Jeejan Thankachan & Associates | Civil & Criminal Law Firm – Kochi, Kerala',
  description:
    'Expert legal representation in civil and criminal matters. Jeejan Thankachan & Associates — trusted advocates in Kochi, Kerala with 879+ cases handled.',
  keywords: 'lawyer Kochi, civil lawyer Kerala, criminal lawyer Ernakulam, Jeejan Thankachan, legal consultation Kerala',
  openGraph: {
    title: 'Jeejan Thankachan & Associates | Law Firm – Kochi, Kerala',
    description: 'Expert legal representation in civil and criminal matters across Kerala.',
    type: 'website',
    locale: 'en_IN',
  },
}

const practiceAreas = [
  {
    icon: '⚖️',
    title: 'Civil Law',
    description:
      'Property disputes, contract enforcement, injunctions, and civil litigation handled with precision and dedication.',
    color: 'from-navy-800 to-navy-900',
  },
  {
    icon: '🏛️',
    title: 'Criminal Law',
    description:
      'Robust criminal defence and prosecution advisory. We protect your rights at every stage of the criminal process.',
    color: 'from-navy-700 to-navy-800',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Family Law',
    description:
      'Divorce, custody, maintenance, and domestic matters resolved with sensitivity and legal expertise.',
    color: 'from-navy-800 to-navy-900',
  },
  {
    icon: '🏢',
    title: 'Corporate & Business',
    description:
      'Company formation, compliance, employment disputes, and commercial litigation for businesses of all sizes.',
    color: 'from-navy-700 to-navy-800',
  },
  {
    icon: '🏠',
    title: 'Property Law',
    description:
      'Title verification, registration disputes, land acquisition matters, and real estate legal advisory.',
    color: 'from-navy-800 to-navy-900',
  },
  {
    icon: '📋',
    title: 'Legal Advisory',
    description:
      'Strategic legal opinions, compliance reviews, and advisory services tailored to your personal or business needs.',
    color: 'from-navy-700 to-navy-800',
  },
]

const stats = [
  { value: '879+', label: 'Cases Handled' },
  { value: '787+', label: 'Cases Won' },
  { value: '15+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
]

const testimonials = [
  {
    name: 'Rajesh Menon',
    role: 'Business Owner, Ernakulam',
    text: 'Jeejan Thankachan & Associates handled my property dispute with exceptional skill. Their attention to detail and commitment to my case was remarkable. Highly recommended.',
    initials: 'RM',
  },
  {
    name: 'Priya Nair',
    role: 'IT Professional, Kochi',
    text: 'I was overwhelmed by my legal situation, but the team guided me step by step with clarity and confidence. The result exceeded my expectations.',
    initials: 'PN',
  },
  {
    name: 'Suresh Kumar',
    role: 'Retired Government Officer',
    text: 'Professional, punctual, and deeply knowledgeable. They resolved a complex inheritance matter that had been pending for years. Outstanding legal team.',
    initials: 'SK',
  },
]

const whyChooseUs = [
  {
    icon: '🔒',
    title: 'Strict Confidentiality',
    desc: "Every client matter is handled with absolute discretion and attorney-client privilege.",
  },
  {
    icon: '🎯',
    title: 'Result-Oriented',
    desc: 'Strategic legal planning focused on the outcome that matters most to you.',
  },
  {
    icon: '📞',
    title: '24/7 Availability',
    desc: "Urgent matters don't wait for business hours. We are reachable when you need us.",
  },
  {
    icon: '🏆',
    title: 'Proven Track Record',
    desc: 'Decades of courtroom experience across Kerala High Court, District Courts, and Tribunals.',
  },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center bg-navy-950 overflow-hidden"
        id="home"
        aria-label="Hero section"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 opacity-95" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10 container mx-auto px-6 lg:px-12 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-yellow-300 text-sm font-medium tracking-wider uppercase">
                Trusted Legal Representation · Kochi, Kerala
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Comprehensive Legal Solutions in{' '}
              <span className="text-yellow-400">Civil &amp; Criminal</span> Matters
            </h1>

            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
              Jeejan Thankachan &amp; Associates delivers precise, passionate, and results-driven
              legal representation. Your justice is our mission.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                Book a Free Consultation
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="tel:+919895060434"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-yellow-400/60 text-white hover:text-yellow-300 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 98950 60434
              </a>
            </div>

            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              {stats.map(s => (
                <div key={s.label}>
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400 font-serif">{s.value}</div>
                  <div className="text-xs text-slate-400 mt-0.5 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-white/20 animate-pulse" />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-20" id="about">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="text-yellow-600 text-sm font-semibold uppercase tracking-widest mb-3">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
              Legal Excellence, Delivered
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              We combine deep legal expertise with personal attention — ensuring every client
              receives strategy, clarity, and advocacy they deserve.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map(item => (
              <div
                key={item.title}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-yellow-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-slate-900 py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">
                About the Firm
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 leading-tight">
                Jeejan Thankachan &amp; Associates —{' '}
                <span className="text-yellow-400">Trust-Focused, Results-Driven</span>
              </h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                At Jeejan Thankachan &amp; Associates, we blend precision with passion — delivering
                legal solutions that stand up in court and stand out in quality. With unwavering
                commitment and strategic excellence, we handle civil, criminal, and advisory matters
                that shape justice across Kerala.
              </p>
              <p className="text-slate-400 leading-relaxed mb-10">
                Based in Vyttila, Kochi, our practice is built on decades of courtroom experience,
                personal attention to every client, and an unrelenting drive to achieve the best
                possible outcome. Every case receives the full weight of our expertise.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  Learn More About Us
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-slate-600 hover:border-yellow-500/50 text-slate-300 hover:text-yellow-300 font-semibold px-6 py-3 rounded-lg transition-all duration-300"
                >
                  Contact Us
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map(s => (
                <div
                  key={s.label}
                  className="bg-slate-800 border border-slate-700 rounded-2xl p-8 text-center hover:border-yellow-500/30 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-4xl md:text-5xl font-bold font-serif text-yellow-400 mb-2">
                    {s.value}
                  </div>
                  <div className="text-slate-400 text-sm uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="bg-gray-50 py-24" id="practice">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="text-yellow-600 text-sm font-semibold uppercase tracking-widest mb-3">
              Our Expertise
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
              Practice Areas
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Deep domain knowledge across the areas of law that matter most to individuals,
              families, and businesses across Kerala.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map(area => (
              <div
                key={area.title}
                className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-1.5 bg-slate-900 w-full" />
                <div className="p-8">
                  <div className="text-4xl mb-4">{area.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 font-serif">
                    {area.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {area.description}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-yellow-600 hover:text-yellow-700 text-sm font-semibold group-hover:gap-2 transition-all duration-300"
                  >
                    Get Consultation
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ATTORNEY PROFILE */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-2 flex justify-center">
                <div className="relative">
                  <div className="w-56 h-56 rounded-full bg-slate-900 border-4 border-yellow-400/30 flex items-center justify-center overflow-hidden shadow-2xl">
                    <span className="text-6xl font-serif font-bold text-yellow-400">JT</span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    Senior Advocate
                  </div>
                </div>
              </div>
              <div className="lg:col-span-3">
                <p className="text-yellow-600 text-sm font-semibold uppercase tracking-widest mb-2">
                  Lead Attorney
                </p>
                <h2 className="text-3xl font-serif font-bold text-slate-900 mb-1">
                  Adv. Jeejan Thankachan
                </h2>
                <p className="text-gray-400 mb-6 text-sm">
                  B.A. LL.B. · Kerala Bar Council · High Court of Kerala
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  With decades of practice across the Kerala High Court, District Courts, and
                  various Tribunals, Adv. Jeejan Thankachan has established a reputation for
                  strategic legal thinking, client-first advocacy, and an unwavering commitment to
                  justice. Specialising in civil, criminal, and advisory matters.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {['Kerala High Court', 'District Courts', 'Civil Law', 'Criminal Law', 'Family Law'].map(tag => (
                    <span
                      key={tag}
                      className="bg-slate-50 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
                >
                  Schedule a Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-slate-900 py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">
              Client Stories
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <div
                key={t.name}
                className="bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-yellow-500/30 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed mb-8 flex-1 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center text-yellow-400 font-bold text-sm flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-slate-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-gray-50 py-24" id="contact">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-yellow-600 text-sm font-semibold uppercase tracking-widest mb-3">
                Get in Touch
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
                Book Your Free Legal Consultation
              </h2>
              <p className="text-gray-500 leading-relaxed mb-10">
                Get expert advice — fast, confidential, and effective. Fill in the form and our
                legal team will reach out within 24 hours.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Office Address</div>
                    <div className="text-gray-500 text-sm mt-1">
                      Thundathil House, Rail Nagar, Vyttila P.O,<br />
                      Kochi – 682019, Kerala, India
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Phone</div>
                    <div className="text-gray-500 text-sm mt-1">
                      <a href="tel:+919895060434" className="hover:text-yellow-600 transition-colors">+91 98950 60434</a><br />
                      <a href="tel:+918891006933" className="hover:text-yellow-600 transition-colors">+91 88910 06933</a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Email</div>
                    <a href="mailto:jeejanin@gmail.com" className="text-gray-500 text-sm mt-1 hover:text-yellow-600 transition-colors block">
                      jeejanin@gmail.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-10 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">Our Commitment</p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: '🔒', text: '100% Confidential' },
                    { icon: '⚡', text: 'Quick Response' },
                    { icon: '📜', text: 'Bar Council Member' },
                    { icon: '🏛️', text: 'High Court Registered' },
                  ].map(b => (
                    <div key={b.text} className="flex items-center gap-2">
                      <span>{b.icon}</span>
                      <span className="text-sm text-gray-600 font-medium">{b.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 lg:p-10">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Send Us a Message</h3>
              <p className="text-gray-400 text-sm mb-8">All consultations are strictly confidential.</p>
              <form action="mailto:jeejanin@gmail.com" method="POST" encType="text/plain" noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name" type="text" name="name" required placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 outline-none transition-all text-sm text-gray-800 placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Phone Number <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="phone" type="tel" name="phone" required placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 outline-none transition-all text-sm text-gray-800 placeholder-gray-400"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-800 mb-1.5">Email Address</label>
                  <input
                    id="email" type="email" name="email" placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 outline-none transition-all text-sm text-gray-800 placeholder-gray-400"
                  />
                </div>
                <div>
                  <label htmlFor="matter" className="block text-sm font-semibold text-slate-800 mb-1.5">Type of Legal Matter</label>
                  <select
                    id="matter" name="matter"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 outline-none transition-all text-sm text-gray-800 bg-white"
                  >
                    <option value="">Select a practice area</option>
                    <option value="civil">Civil Law</option>
                    <option value="criminal">Criminal Law</option>
                    <option value="family">Family Law</option>
                    <option value="corporate">Corporate &amp; Business</option>
                    <option value="property">Property Law</option>
                    <option value="advisory">Legal Advisory</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-800 mb-1.5">Brief Description</label>
                  <textarea
                    id="message" name="message" rows={4} placeholder="Describe your legal matter briefly..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 outline-none transition-all text-sm text-gray-800 placeholder-gray-400 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Submit Consultation Request
                </button>
                <p className="text-center text-xs text-gray-400">
                  🔒 Your information is strictly confidential and protected by attorney-client privilege.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-yellow-500 py-16">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4">
            Need Legal Help? We are Here.
          </h2>
          <p className="text-slate-800 mb-8 max-w-xl mx-auto">
            Don&apos;t wait — speak with a qualified advocate today. Your first consultation is free.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:+919895060434"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              📞 Call Now: +91 98950 60434
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=+99999999999&text=Hello%2C%20I%20need%20legal%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
