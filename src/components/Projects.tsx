import { motion } from 'motion/react';
import { ArrowUpRight, Shield, Zap, Globe } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "Domino’s Regional Infrastructure",
      category: "Full-Stack Ecosystem",
      description: "Engineered a unified infrastructure for web, admin dashboards, and call center systems handling millions of orders.",
      problem: "Fragmentation between consumer-facing web and internal regional systems led to operational friction.",
      solution: "Architected a unified React ecosystem with shared state patterns and optimized asset delivery strategies.",
      impact: "Reduced regional order turnaround by 15% and streamlined multi-platform management.",
      tags: ["React", "Redux", "Node.js", "Performance"],
      icon: <Globe className="text-blue-400" size={24} />
    },
    {
      title: "AI-Powered Storage Platform",
      category: "Cloud Infrastructure",
      description: "A high-security storage engine featuring chunked uploads and real-time streaming.",
      problem: "Browser limitations when handling TBs of encrypted data with minimal latency.",
      solution: "Implemented chunk-based uploads, file streaming, and off-main-thread encryption using Web Workers.",
      impact: "Achieved Google CASA compliance and zero-downtime file processing.",
      tags: ["TypeScript", "Web Workers", "CASA", "Security"],
      icon: <Shield className="text-emerald-400" size={24} />
    },
    {
      title: "iOS Live Activities Bridging",
      category: "Mobile Performance",
      description: "Real-time user engagement widgets for the iOS lock screen ecosystem.",
      problem: "Users losing context of critical app updates once the lock screen was engaged.",
      solution: "Developed native iOS Live Activity widgets using SwiftUI, bridged to React Native for real-time state sync.",
      impact: "Increased user session retention and elevated the application perceived performance.",
      tags: ["React Native", "SwiftUI", "Native Bridge"],
      icon: <Zap className="text-amber-400" size={24} />
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-4">/ Case Studies</h2>
        <h3 className="text-4xl font-display font-medium">Solving Complex Problems at Scale.</h3>
      </div>

      <div className="space-y-12">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card group overflow-hidden rounded-3xl grid lg:grid-cols-[1.2fr,1fr] gap-0 border-zinc-800/50 hover:border-zinc-700 transition-colors"
          >
            <div className="p-8 md:p-12 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center">
                  {project.icon}
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{project.category}</p>
                  <h4 className="text-2xl font-display font-medium">{project.title}</h4>
                </div>
              </div>

              <p className="text-zinc-400 leading-relaxed text-lg italic">
                "{project.description}"
              </p>

              <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-zinc-800/50">
                <div>
                  <p className="text-xs uppercase text-zinc-500 font-mono mb-2">The Problem</p>
                  <p className="text-sm text-zinc-300 leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-zinc-500 font-mono mb-2">The Solution</p>
                  <p className="text-sm text-zinc-300 leading-relaxed">{project.solution}</p>
                </div>
              </div>

              <div className="pt-8 flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded border border-zinc-800 text-zinc-500 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-zinc-900 border-l border-zinc-800 p-8 md:p-12 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs uppercase text-zinc-500 font-mono">Quantifiable Impact</p>
                <p className="text-3xl font-display font-medium text-white italic">
                  {project.impact}
                </p>
              </div>

              <div className="mt-12 flex items-center gap-4">
                <button className="flex-1 px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition-colors border border-zinc-700/50 flex items-center justify-center gap-2">
                  View Detail
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
