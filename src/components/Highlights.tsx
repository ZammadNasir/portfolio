import { motion } from 'motion/react';
import { Award, Code2, Users2, Trophy } from 'lucide-react';

export default function Highlights() {
  const highlightItems = [
    {
      icon: <Award className="text-zinc-400" size={24} />,
      title: "Google CASA Compliance",
      description: "Achieved strict enterprise-level security standards for browser-side data handling."
    },
    {
      icon: <Trophy className="text-zinc-400" size={24} />,
      title: "Regional Optimization Leader",
      description: "Unified disparate frontend systems for Domino’s regional operations."
    },
    {
      icon: <Code2 className="text-zinc-400" size={24} />,
      title: "Performance Champion",
      description: "Reduced mobile load times by 30% through advanced bridge optimization."
    },
    {
      icon: <Users2 className="text-zinc-400" size={24} />,
      title: "Tech Lead Potential",
      description: "Mentored junior devs and established UI component standards across multi-platform teams."
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {highlightItems.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col gap-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
              {item.icon}
            </div>
            <div>
              <h4 className="font-display font-medium text-lg mb-2">{item.title}</h4>
              <p className="text-sm text-zinc-500 leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
