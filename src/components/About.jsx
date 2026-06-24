import { motion } from 'framer-motion'
import { GraduationCap, Code2, Brain, Target } from 'lucide-react'

const FOCUS = [
  { icon: Code2, label: 'Frontend Development', desc: 'Building responsive, accessible UIs with React and Tailwind CSS.' },
  { icon: Target, label: 'Practical Coding', desc: 'Shipping small, working tools rather than half-built ideas.' },
  { icon: Brain, label: 'Problem Solving', desc: 'Breaking down real-world requirements into clean code.' },
  { icon: GraduationCap, label: 'DSA Learning', desc: 'Working through patterns systematically — arrays to graphs.' },
]

export default function About() {
  return (
    <section id="about" className="section-pad relative px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-cyanlit mb-3">About Me</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
            Turning ideas into <span className="text-gradient">clean code</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="font-display font-semibold text-xl text-white mb-4">Education</h3>
            <ul className="space-y-4 text-white/70 text-sm">
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>B.Tech, Information Technology</span>
                <span className="text-white/40">2024 – 2028</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>HMR Institute of Technology &amp; Management</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>Affiliated to GGSIPU</span>
              </li>
              <li className="flex justify-between">
                <span>CGPA</span>
                <span className="text-gradient font-semibold">8.6 / 10</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {FOCUS.map((f) => (
              <div key={f.label} className="glass glass-hover rounded-xl p-5">
                <f.icon className="text-cyanlit mb-3" size={22} />
                <p className="font-display font-semibold text-sm text-white mb-1">{f.label}</p>
                <p className="text-xs text-white/55 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
