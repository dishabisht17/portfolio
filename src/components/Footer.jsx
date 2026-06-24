import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative px-6 py-8 border-t border-white/10">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} Disha Bisht. Built with React &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/dishabisht17" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-cyanlit transition-colors">
            <Github size={17} />
          </a>
          <a href="https://www.linkedin.com/in/disha-bisht-504a58334" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-violet transition-colors">
            <Linkedin size={17} />
          </a>
          <a href="mailto:bishtdisha9779@gmail.com" className="text-white/50 hover:text-fuchsia transition-colors">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
