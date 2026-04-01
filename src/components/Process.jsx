import { motion } from 'framer-motion'
import { Search, Pencil, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Understand Your Business',
    desc: "We start with a deep-dive call to understand your goals, your customers, and what makes your business stand out. No cookie-cutter templates here.",
    detail: '30-min strategy call',
  },
  {
    number: '02',
    icon: Pencil,
    title: 'Design & Build',
    desc: 'We design a custom site aligned with your brand, then build it with clean code optimized for speed, mobile, and conversions.',
    detail: '5–7 day turnaround',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Launch & Optimize',
    desc: "We launch your site, handle the technical setup, and follow up with tweaks to make sure it's converting from day one.",
    detail: 'Ongoing support included',
  },
]

export default function Process() {
  return (
    <section id="process" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-xs font-semibold text-slate-400 tracking-widest uppercase mb-5">
            How It Works
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-white tracking-tight mb-4">
            Simple process,{' '}
            <span className="text-gradient">exceptional result</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            From first call to live site in under 2 weeks.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="relative p-7 rounded-2xl glass border border-white/[0.07] hover:border-blue-500/20 transition-all duration-300 group"
                >
                  {/* Step number background */}
                  <div className="absolute top-6 right-6 font-display text-6xl font-800 text-white/[0.03] select-none leading-none">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-5 group-hover:bg-blue-500/15 transition-colors">
                    <Icon size={22} className="text-blue-400" strokeWidth={1.8} />
                  </div>

                  {/* Number pill */}
                  <span className="inline-block px-2.5 py-1 text-xs font-700 text-blue-400 bg-blue-500/10 rounded-full mb-3 font-display">
                    Step {step.number}
                  </span>

                  <h3 className="font-display text-xl font-700 text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{step.desc}</p>

                  {/* Detail chip */}
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400/60" />
                    <span className="text-xs text-slate-500">{step.detail}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
