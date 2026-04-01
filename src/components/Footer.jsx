import { Zap, Mail, MessageCircle, ExternalLink } from 'lucide-react'

const links = {
  Quick: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Book a Call', href: 'https://calendly.com/iampatil1804' },
  ],
  Work: [
    { label: 'IronForge Fitness', href: 'https://ironforge365.netlify.app/' },
    { label: 'Mocktails Cafe', href: 'https://mocktailsforyou.netlify.app/' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Zap size={16} className="text-white fill-white" />
              </div>
              <span className="font-display font-700 text-lg text-white">Webloom<span className="text-blue-400">.</span></span>
            </a>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-6">
              Premium web design for local businesses that want to grow. Gyms, cafes, salons — we've got you covered.
            </p>
            <div className="flex flex-col gap-3">
              <a href="webloomstudio@outlook.com" className="flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors">
                <Mail size={14} className="text-blue-400" />
                webloomstudio@outlook.com
              </a>
              <a href="https://wa.me/918605221851" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors">
                <MessageCircle size={14} className="text-emerald-400" />
                +91 8605221851
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">{heading}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm text-slate-500 hover:text-white transition-colors flex items-center gap-1.5 group"
                    >
                      {item.label}
                      {item.href.startsWith('http') && (
                        <ExternalLink size={11} className="opacity-0 group-hover:opacity-60 transition-opacity" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Webloom Studio. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs">
            Built with precision. Designed to convert.
          </p>
        </div>
      </div>
    </footer>
  )
}
