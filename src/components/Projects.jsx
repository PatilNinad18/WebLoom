import { motion } from 'framer-motion'
import { ArrowUpRight, Dumbbell, Coffee } from 'lucide-react'
import gymImg from '../assets/gym.png'
import mocktailImg from '../assets/mocktail.png'

const projects = [
  {
    id: 1,
    icon: Dumbbell,
    category: 'Fitness Studio',
    title: 'IronForge Fitness',
    description: 'Designed to drive trial bookings and member inquiries. Clean, high-energy design that motivates visitors to take action the moment they land.',
    link: 'https://ironforge365.netlify.app/',
    image: gymImg,
    tags: ['Booking System', 'WhatsApp CTA', 'Mobile Optimized'],
    results: ['3× increase in inquiries', 'Free trial bookings via site'],
    accentColor: '#22c55e',
    accentText: 'text-green-400',
    accentBg: 'bg-green-500/10',
    borderHover: 'hover:border-green-500/25',
  },
  {
    id: 2,
    icon: Coffee,
    category: 'Café & Restaurant',
    title: 'Mocktails Cafe',
    description: 'Built to showcase the menu and increase footfall. Warm, inviting design that brings the café experience to life online and drives walk-ins.',
    link: 'https://mocktailsforyou.netlify.app/',
    image: mocktailImg,
    tags: ['Menu Showcase', 'Location Map', 'Instagram Feed'],
    results: ['Higher in-store footfall', 'Menu views up significantly'],
    accentColor: '#f59e0b',
    accentText: 'text-amber-400',
    accentBg: 'bg-amber-500/10',
    borderHover: 'hover:border-amber-500/25',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-xs font-semibold text-slate-400 tracking-widest uppercase mb-5">
              Our Work
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-700 text-white tracking-tight">
              Real projects,{' '}
              <span className="text-gradient">real results</span>
            </h2>
          </div>
          <p className="text-slate-400 text-base md:max-w-xs">
            Every site we build is optimized for one goal — getting you more customers.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative rounded-2xl glass border border-white/[0.07] ${project.borderHover} transition-all duration-300 overflow-hidden block`}
              >
                {/* Screenshot */}
                <div className="relative w-full h-52 overflow-hidden bg-[#0c0f1a]">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060912] via-[#060912]/20 to-transparent z-10" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent z-10" />

                  <img
                    src={project.image}
                    alt={`${project.title} website screenshot`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Live badge */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs text-slate-300 font-medium">Live</span>
                  </div>

                  {/* Arrow on hover */}
                  <div className="absolute top-3 left-3 z-20 w-8 h-8 rounded-lg bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight size={14} className="text-white" />
                  </div>
                </div>

                {/* Card content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${project.accentBg} flex items-center justify-center`}>
                        <Icon size={18} className={project.accentText} strokeWidth={1.8} />
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 font-medium block">{project.category}</span>
                        <h3 className="font-display text-lg font-700 text-white leading-tight">{project.title}</h3>
                      </div>
                    </div>
                    <span className={`text-xs ${project.accentText} font-medium hidden sm:block`}>
                      View site →
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

                  {/* Results */}
                  <div className="flex flex-col gap-1 mb-4">
                    {project.results.map((r) => (
                      <div key={r} className="flex items-center gap-2 text-xs">
                        <span className="w-1 h-1 rounded-full" style={{ background: project.accentColor + '99' }} />
                        <span className="text-slate-300">{r}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 text-xs rounded-full bg-white/[0.05] text-slate-400 border border-white/[0.07]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-slate-600 text-sm mt-8"
        >
          More projects available on request —{' '}
          <a href="https://wa.me/918605221851" className="text-blue-500 hover:text-blue-400 transition-colors">
            let's chat
          </a>
        </motion.p>
      </div>
    </section>
  )
}