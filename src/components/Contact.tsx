import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-4">/ Connectivity</h2>
          <h3 className="text-4xl md:text-5xl font-display font-medium mb-8">Ready to build <br /><span className="text-gradient">the next big thing?</span></h3>
          <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
            I'm currently open to new challenges and collaborative projects. Whether you have a specific role in mind or just want to discuss performance-first architecture, feel free to reach out.
          </p>

          <div className="flex flex-col gap-6">
            <a href="mailto:zammadnasir@gmail.com" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-950 transition-all">
                <Mail size={20} />
              </div>
              <span className="text-zinc-300 font-mono text-sm">zammadnasir@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/zammad-nasir/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:bg-blue-500 group-hover:border-blue-400 transition-all">
                <Linkedin size={20} />
              </div>
              <span className="text-zinc-300 font-mono text-sm">LinkedIn Profile</span>
            </a>
            <a href="https://github.com/ZammadNasir" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:bg-zinc-100 group-hover:text-zinc-950 transition-all">
                <Github size={20} />
              </div>
              <span className="text-zinc-300 font-mono text-sm">GitHub Projects</span>
            </a>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12 rounded-3xl"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-zinc-500">Name</label>
                <input type="text" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:border-zinc-400 transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-zinc-500">Email</label>
                <input type="email" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:border-zinc-400 transition-colors" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-zinc-500">Message</label>
              <textarea rows={4} className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:border-zinc-400 transition-colors resize-none" placeholder="Tell me about your project..." />
            </div>
            <button className="w-full bg-white text-zinc-950 font-medium py-4 rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
              Send Message
              <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
