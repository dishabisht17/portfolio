import { motion } from 'framer-motion'

const CATEGORIES = [
  { title: 'Programming', items: ['C', 'C++', 'JavaScript'], accent: 'from-violet to-bluelit' },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'], accent: 'from-fuchsia to-violet' },
  { title: 'Core CS', items: ['OOP', 'DBMS'], accent: 'from-cyanlit to-bluelit' },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code'], accent: 'from-bluelit to-fuchsia' },
]

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-cyanlit mb-3">Skills</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
            What I <span className="text-gradient">work with</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6 relative overflow-hidden"
            >
              <div className={`absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br ${cat.accent} opacity-20 blur-2xl`} />
              <h3 className="font-display font-semibold text-white mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-medium text-white/75 border border-white/15 rounded-full px-3 py-1.5 hover:border-cyanlit/50 hover:text-white transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
