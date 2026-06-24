import { motion } from 'framer-motion'

const COMPETENCIES = [
  'Strong Communication',
  'Consistency & Discipline',
  'Attention to Detail',
  'Team Collaboration',
  'Quick Learner',
  'Task-Oriented Execution',
]

export default function Competencies() {
  return (
    <section className="relative px-6 pb-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-cyanlit mb-3">Core Competencies</p>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-3">
          {COMPETENCIES.map((c, i) => (
            <motion.span
              key={c}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass rounded-full px-5 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:border-violet/50 transition-colors"
            >
              {c}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
