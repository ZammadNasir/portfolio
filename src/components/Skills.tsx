import { motion } from 'motion/react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Core Technologies",
      skills: ["JavaScript (ES6+)", "TypeScript", "React 19", "Next.js", "React Native", "SwiftUI"]
    },
    {
      title: "State & API",
      skills: ["Redux Toolkit", "RESTful APIs", "GraphQL", "Axios", "Zustand"]
    },
    {
      title: "Performance & Security",
      skills: ["Web Workers", "Lazy Loading", "Chunked Uploads", "File Streaming", "Google CASA Compliance"]
    },
    {
      title: "Tools & DevOps",
      skills: ["Git", "Vite", "Expo", "Fastlane", "CI/CD Pipelines"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <h2 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-4">/ Technical Stack</h2>
          <h3 className="text-4xl font-display font-medium">Built for Performance.</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl"
            >
              <h4 className="text-sm font-mono text-zinc-400 mb-6 pb-4 border-b border-zinc-800">
                {category.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs font-medium text-zinc-300 hover:border-white/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
