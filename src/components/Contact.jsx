import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="section-pad relative px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-mono tracking-[0.3em] uppercase text-cyanlit mb-3">Contact</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
            Let's <span className="text-gradient">build something</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <a href="mailto:bishtdisha9779@gmail.com" className="glass glass-hover rounded-xl p-5 flex items-center gap-4">
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-fuchsia flex items-center justify-center flex-shrink-0">
              <Mail size={17} className="text-white" />
            </span>
            <div>
              <p className="text-xs text-white/45">Email</p>
              <p className="text-sm text-white/85">bishtdisha9779@gmail.com</p>
            </div>
          </a>
          <a href="tel:+917428207392" className="glass glass-hover rounded-xl p-5 flex items-center gap-4">
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-cyanlit to-bluelit flex items-center justify-center flex-shrink-0">
              <Phone size={17} className="text-white" />
            </span>
            <div>
              <p className="text-xs text-white/45">Phone</p>
              <p className="text-sm text-white/85">+91 7428207392</p>
            </div>
          </a>
          <div className="glass rounded-xl p-5 flex items-center gap-4">
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia to-violet flex items-center justify-center flex-shrink-0">
              <MapPin size={17} className="text-white" />
            </span>
            <div>
              <p className="text-xs text-white/45">Location</p>
              <p className="text-sm text-white/85">Delhi, India</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
