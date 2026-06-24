import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react'

const FLOATERS = [
  { label: 'React', top: '18%', left: '8%', delay: 0 },
  { label: 'JS', top: '70%', left: '12%', delay: 1.2 },
  { label: 'Tailwind', top: '25%', left: '85%', delay: 0.6 },
  { label: 'Git', top: '75%', left: '88%', delay: 1.8 },
  { label: 'C++', top: '50%', left: '4%', delay: 2.4 },
]

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {FLOATERS.map((f, i) => (
        <motion.div
          key={f.label}
          className="hidden lg:block absolute glass rounded-xl px-4 py-2 text-xs font-mono text-white/70"
          style={{ top: f.top, left: f.left }}
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: f.delay, ease: 'easeInOut' }}
        >
          {f.label}
        </motion.div>
      ))}

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-white/70 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-cyanlit animate-pulse" />
          Delhi, India
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-tight text-white"
        >
          Hi, I'm <span className="text-gradient">Disha Bisht</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 font-display text-lg md:text-xl text-white/80"
        >
          Frontend Developer <span className="text-white/40">|</span> B.Tech IT Student
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-white/60 leading-relaxed max-w-xl mx-auto"
        >
          Second-year B.Tech Information Technology student at HMRITM, GGSIPU, passionate about
          building responsive web applications and practical frontend solutions. Currently
          strengthening DSA foundations and focused on clean, efficient code.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo('projects')}
            data-cursor-hover
            className="btn-gradient bg-300% rounded-full px-6 py-3 text-sm font-semibold text-white flex items-center gap-2"
          >
            View Projects <ArrowRight size={16} />
          </button>
          <a
            href="/resume.pdf"
            download
            data-cursor-hover
            className="glass glass-hover rounded-full px-6 py-3 text-sm font-semibold text-white flex items-center gap-2"
          >
            Download Resume <Download size={16} />
          </a>
          <button
            onClick={() => scrollTo('contact')}
            data-cursor-hover
            className="rounded-full px-6 py-3 text-sm font-semibold text-white/80 border border-white/15 hover:border-white/40 transition-colors"
          >
            Contact Me
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 flex items-center justify-center gap-5"
        >
          <a href="https://github.com/dishabisht17" target="_blank" rel="noopener noreferrer" data-cursor-hover className="text-white/60 hover:text-cyanlit transition-colors">
            <Github size={22} />
          </a>
          <a href="https://www.linkedin.com/in/disha-bisht-504a58334" target="_blank" rel="noopener noreferrer" data-cursor-hover className="text-white/60 hover:text-violet transition-colors">
            <Linkedin size={22} />
          </a>
          <a href="mailto:bishtdisha9779@gmail.com" data-cursor-hover className="text-white/60 hover:text-fuchsia transition-colors">
            <Mail size={22} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
