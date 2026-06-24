import { motion } from 'framer-motion'
import { Trophy, Award } from 'lucide-react'

const ACHIEVEMENTS = [
  {
    icon: Trophy,
    title: 'Top 25 — Smart India Hackathon (Internal Selection)',
    desc: 'Selected among the top 25 teams in internal SIH selection.',
  },
  {
    icon: Award,
    title: '1st Position — Quiz Competition',
    desc: '"Effective Sales & Marketing Strategy for Entrepreneurs/Startups" seminar, organized by HMRITM.',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad relative px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-cyanlit mb-3">Achievements</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
            Milestones along the <span className="text-gradient">way</span>
          </h2>
        </motion.div>

        <div className="relative pl-8 border-l border-white/15 space-y-10">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              <span className="absolute -left-[37px] top-0 w-6 h-6 rounded-full bg-gradient-to-br from-violet to-cyanlit flex items-center justify-center">
                <a.icon size={13} className="text-white" />
              </span>
              <div className="glass glass-hover rounded-xl p-6">
                <h3 className="font-display font-semibold text-white mb-2">{a.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
