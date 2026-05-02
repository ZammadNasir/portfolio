import { motion } from 'motion/react';

export default function Experience() {
  const experiences = [
    {
      role: "Frontend Engineer",
      company: "AI Storage Platform",
      period: "Current",
      achievements: [
        "Architecting chunked upload systems handling enterprise-scale file transfers.",
        "Implementing Google CASA security standards for browser-side encryption.",
        "Optimizing data streaming performance using Web Workers and indexedDB."
      ]
    },
    {
      role: "Mid-Level React Developer",
      company: "Domino’s Regional (Web/Mobile)",
      period: "2023 - 2024",
      achievements: [
        "Led the front-end unification of admin, web outlet, and call-center platforms.",
        "Reduced regional API load by 30% through advanced caching and memoization.",
        "Managed regional UI component libraries for consistency across 3+ sub-platforms."
      ]
    },
    {
      role: "React Native Specialist",
      company: "Product Studio",
      period: "2.5 Years Total",
      achievements: [
        "Developed SwiftUI-bridged Live Activities for high-visibility real-time apps.",
        "Optimized Expo-based CI/CD pipelines reducing deployment times by 40%.",
        "Pioneered performance-first patterns for complex data-grid mobile views."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-4">/ Professional Timeline</h2>
          <h3 className="text-4xl font-display font-medium">Experience Focused on Growth.</h3>
        </div>

        <div className="space-y-4">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glass-card p-8 rounded-2xl hover:bg-zinc-800/50 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="text-xl font-display font-medium">{exp.role}</h4>
                  <p className="text-zinc-500 font-mono text-sm">{exp.company}</p>
                </div>
                <div className="text-zinc-500 font-mono text-sm px-4 py-1 rounded-full border border-zinc-800">
                  {exp.period}
                </div>
              </div>
              <ul className="space-y-3">
                {exp.achievements.map((item, i) => (
                  <li key={i} className="flex gap-3 text-zinc-400 text-sm leading-relaxed">
                    <span className="text-zinc-600 mt-1.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
