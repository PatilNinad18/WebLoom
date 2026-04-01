import { useRef } from 'react'
import { motion } from 'framer-motion'

const services = [
  {
    title: 'Website & Landing Page',
    headline: 'Turn your website into a 24/7 sales machine',
    desc: 'Stop wasting money on ads that lead nowhere. We build high-converting pages that turn cold visitors into inquiries, bookings, and paying customers.',
  },
  {
    title: 'E-Commerce',
    headline: 'Build an online store that actually makes sales',
    desc: 'Nice product pages don’t matter if your checkout leaks customers. We design smooth, trust-driven shopping experiences that reduce drop-offs and increase revenue.',
  },
  {
    title: 'Branding',
    headline: "Look like you charge what you're worth",
    desc: 'If your brand looks average, people expect cheap prices. We craft clean, premium identities that position you above competitors and justify higher pricing.',
  },
  {
    title: 'Lead & Booking Systems',
    headline: 'Capture leads and fill your calendar automatically',
    desc: 'No more missed inquiries or manual follow-ups. We integrate WhatsApp and booking systems that turn visitors into confirmed leads on autopilot.',
  },
]

const marqueeItems = [
  'More Leads',
  'More Bookings',
  'Higher Conversion Rates',
  'Better First Impressions',
  'Premium Brand Positioning',
  'Faster Customer Inquiries',
  'Automated Scheduling',
  'Revenue-Focused Design',
]

function MarqueeLine({ reverse = false }) {
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems]
  return (
     <div className="overflow-hidden">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        initial={{ x: reverse ? "-33.33%" : "0%" }}
        animate={{ x: reverse ? "0%" : "-33.33%" }}
        transition={{ 
          duration: 30, // Adjust speed here
          ease: "linear", 
          repeat: Infinity 
        }}
      >
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-8 flex-shrink-0">
            <span className="text-sm font-semibold text-slate-500 tracking-widest uppercase">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/40 flex-shrink-0" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="font-display text-6xl md:text-8xl font-800 text-white tracking-tight leading-none">
            What We Do
          </h2>
        </motion.div>

        {/* Service rows */}
        <div className="divide-y divide-white/[0.07]">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-1 md:grid-cols-2 gap-6 py-10 md:py-12 cursor-default hover:bg-white/[0.015] transition-colors duration-300 rounded-xl px-2"
            >
              {/* Left: service name */}
              <div className="flex items-start">
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-600 font-mono tabular-nums">0{i + 1}</span>
                  <h3 className="font-display text-2xl md:text-3xl font-600 text-white group-hover:text-blue-300 transition-colors duration-300">
                    {s.title}
                  </h3>
                </div>
              </div>

              {/* Right: detail */}
              <div>
                <p className="text-base font-semibold text-white mb-2 leading-snug">{s.headline}</p>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee strip */}
      <div className="mt-20 py-5 border-y border-white/[0.06] space-y-4 overflow-hidden">
        <MarqueeLine />
        <MarqueeLine reverse />
      </div>
    </section>
  )
}
