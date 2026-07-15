import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const PROJECTS = [
  {
    title: 'LinkVault',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    desc: 'Full-stack URL shortener with click analytics. Users sign up, create short links, and track how many times each link was clicked. Built with real auth, a PostgreSQL database, and server-side API routes.',
    live: 'https://linkvault-mu-liart.vercel.app/',
    repo: 'https://github.com/dishabisht17/linkvault',
    accent: 'from-violet to-cyanlit',
  },
  {
    title: 'Password Vault',
    tech: ['React.js', 'JavaScript'],
    desc: 'Password generator with adjustable length, character toggles, copy-to-clipboard, and a live password strength meter.',
    live: 'https://password-vault-khaki.vercel.app/',
    repo: 'https://github.com/dishabisht17/password-vault',
    accent: 'from-fuchsia to-violet',
  },
  {
    title: 'DSA Revision Scheduler',
    tech: ['React.js', 'JavaScript', 'Tailwind CSS'],
    desc: 'Spaced-repetition app built with React Context API and localStorage, using 1/3/7/15/30-day revision intervals, an analytics dashboard, overdue detection, search, filters, and recall tracking.',
    live: 'https://code-revision-scheduler.vercel.app',
    repo: 'https://github.com/dishabisht17/Code-Revision-Scheduler',
    accent: 'from-cyanlit to-bluelit',
  },
  {
    title: 'Currency Converter',
    tech: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Real-time currency converter using the Frankfurter API. Supports multiple currencies with live exchange rates fetched on demand.',
    live: 'https://currency-converter-pi-pink-37.vercel.app/',
    repo: 'https://github.com/dishabisht17/currency-converter',
    accent: 'from-bluelit to-cyanlit',
  },
  {
    title: 'Task Manager App',
    tech: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Responsive task management app with add/delete/manage functionality, real-time task updates, completion tracking, and a mobile-friendly UI.',
    live: 'https://dishabisht17.github.io/task-manager/',
    repo: 'https://github.com/dishabisht17/task-manager',
    accent: 'from-violet to-bluelit',
  },
]
export default function Projects() {
  return (
    <section id="projects" className="section-pad relative px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-cyanlit mb-3">Projects</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
            Things I've <span className="text-gradient">built</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-7">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`glass glass-hover rounded-2xl p-7 relative overflow-hidden flex flex-col ${
                i === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div className={`absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${p.accent} opacity-15 blur-3xl`} />

              <h3 className="font-display font-bold text-xl text-white mb-2">{p.title}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech.map((t) => (
                  <span key={t} className="text-[11px] font-mono text-white/60 border border-white/15 rounded-full px-2.5 py-1">
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-sm text-white/65 leading-relaxed flex-1">{p.desc}</p>

              <div className="flex gap-3 mt-6">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="btn-gradient bg-300% rounded-full px-4 py-2 text-xs font-semibold text-white flex items-center gap-1.5"
                >
                  Live Demo <ExternalLink size={13} />
                </a>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="rounded-full px-4 py-2 text-xs font-semibold text-white/80 border border-white/15 hover:border-white/40 transition-colors flex items-center gap-1.5"
                >
                  GitHub <Github size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
