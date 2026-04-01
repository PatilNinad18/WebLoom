import { motion } from 'framer-motion'
import { CalendarDays, MessageCircle, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-600/12 rounded-full blur-[120px]" />
      </div>
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative p-10 md:p-16 rounded-3xl glass-strong border border-white/[0.1] overflow-hidden text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-indigo-700/5 pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-300 tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Currently Accepting Clients
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-800 text-white tracking-tight mb-5 leading-[1.05]">
              Ready to get<br />
              <span className="text-gradient">more customers?</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-lg mx-auto mb-10 leading-relaxed">
              Let's build a website that works as hard as you do. Book a free 30-minute call and we'll map out exactly what your business needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://calendly.com/iampatil1804"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 hover:-translate-y-1 text-sm"
              >
                <CalendarDays size={16} />
                Book a Free Call
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/918605221851"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 glass border border-white/10 hover:border-emerald-500/30 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-1 text-sm"
              >
                <MessageCircle size={16} className="text-emerald-400" />
                Chat on WhatsApp
              </a>
            </div>
            <p className="mt-6 text-slate-600 text-xs">No commitment. Just a conversation.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
