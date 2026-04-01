import { motion } from 'framer-motion'
import { Quote, Star, Dumbbell, Coffee, Store } from 'lucide-react'

const testimonials = [
  {
    name: 'Vikram Malhotra',
    role: 'Owner, IronForge Fitness',
    icon: Dumbbell,
    text: "Before Webloom, we had zero online presence. Now we get 4–5 genuine inquiries every week directly through the site. The booking system alone has saved hours of back-and-forth on WhatsApp. Best investment we made this year.",
    stars: 5,
    highlight: '4–5 inquiries/week',
    accent: 'text-orange-400',
    accentBg: 'bg-orange-500/10',
  },
  {
    name: 'Priya Sharma',
    role: 'Co-founder, Mocktails Cafe',
    icon: Coffee,
    text: "The website feels like us — warm, fun, and welcoming. Customers started mentioning they found us online within the first week. Webloom made the whole process smooth and stress-free. Super happy with the result.",
    stars: 5,
    highlight: 'Customers finding them online',
    accent: 'text-amber-400',
    accentBg: 'bg-amber-500/10',
  },
  {
    name: 'Rohan Desai',
    role: 'Owner, Elite Cuts Barbershop',
    icon: Store,
    text: "I was skeptical at first — thought a website wouldn't matter for a barbershop. Wrong. Our appointment slots now fill up days in advance, and the WhatsApp button gets constant pings. Worth every rupee.",
    stars: 5,
    highlight: 'Slots booked days in advance',
    accent: 'text-blue-400',
    accentBg: 'bg-blue-500/10',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-xs font-semibold text-slate-400 tracking-widest uppercase mb-5">
            Client Stories
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-white tracking-tight mb-4">
            Trusted by local{' '}
            <span className="text-gradient">business owners</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            Real feedback from real businesses we've helped grow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => {
            const Icon = t.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative p-7 rounded-2xl glass border border-white/[0.07] hover:border-white/[0.12] transition-all duration-300 flex flex-col gap-5"
              >
                {/* Quote icon */}
                <Quote size={24} className="text-white/10 fill-white/10 flex-shrink-0" />

                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, s) => (
                    <Star key={s} size={13} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-slate-300 text-sm leading-relaxed flex-1">"{t.text}"</p>

                {/* Highlight stat */}
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${t.accentBg} border border-white/[0.06]`}>
                  <span className={`text-xs font-semibold ${t.accent}`}>{t.highlight}</span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-1 border-t border-white/[0.06]">
                  <div className={`w-10 h-10 rounded-xl ${t.accentBg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} className={t.accent} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
