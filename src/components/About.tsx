import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-[1fr,2fr] gap-12 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="sticky top-32"
        >
          <h2 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-4">/ Approach</h2>
          <h3 className="text-3xl font-display font-medium">Architecting for impact.</h3>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <p className="text-xl text-zinc-300 leading-relaxed">
            I don’t just build interfaces; I architect systems. With over 2.5 years of experience, I’ve specialized in bridging the gap between complex backend constraints and fluid user experiences.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            Whether it’s optimizing regional delivery systems for Domino’s or implementing encrypted, chunk-based streaming for AI storage platforms, I focus on performance, security (CASA compliant), and long-term scalability. My work is defined by a commitment to technical excellence and a user-centric philosophy.
          </p>
          
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-zinc-800">
            <div>
              <p className="text-4xl font-display font-medium mb-2">2.5+</p>
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-display font-medium mb-2">30+</p>
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Projects Delivered</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
