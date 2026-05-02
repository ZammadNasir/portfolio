import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Navbar() {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
    >
      <div className="glass-card flex items-center px-6 py-3 rounded-full gap-8 max-w-fit shadow-xl shadow-black/20">
        <div className="flex items-center gap-6">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
        
        <div className="w-[1px] h-4 bg-zinc-800" />
        
        <div className="flex items-center gap-4">
          <a href="https://github.com/ZammadNasir" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/zammad-nasir/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="mailto:zammadnasir@gmail.com" className="text-zinc-400 hover:text-white transition-colors">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
