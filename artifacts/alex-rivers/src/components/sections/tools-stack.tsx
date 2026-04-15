import { motion } from "framer-motion";
import { PenTool, Terminal, Film, Zap } from "lucide-react";

const stacks = [
  {
    category: "Design",
    icon: <PenTool className="w-5 h-5" />,
    items: [
      { name: "Figma", desc: "My main design environment for everything" },
      { name: "Framer", desc: "For rapid interactive prototyping" },
      { name: "Spline", desc: "3D objects and scenes without the headache" },
    ]
  },
  {
    category: "Code",
    icon: <Terminal className="w-5 h-5" />,
    items: [
      { name: "React", desc: "The UI layer for almost everything I ship" },
      { name: "Tailwind CSS", desc: "Utility-first and I love it" },
      { name: "Vite", desc: "Lightning fast dev setup, zero config pain" },
    ]
  },
  {
    category: "Content & Video",
    icon: <Film className="w-5 h-5" />,
    items: [
      { name: "CapCut", desc: "Fast, surprisingly powerful video editing" },
      { name: "Notion", desc: "Where every idea starts" },
      { name: "Descript", desc: "Record, edit, and ship content faster" },
    ]
  },
  {
    category: "Automation & Analytics",
    icon: <Zap className="w-5 h-5" />,
    items: [
      { name: "Zapier", desc: "Connects everything without custom glue code" },
      { name: "Plausible", desc: "Privacy-first analytics that actually makes sense" },
      { name: "Resend", desc: "Email infrastructure that just works" },
    ]
  }
];

export function ToolsStack() {
  return (
    <section id="stack" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Tools & Stack</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            The software, frameworks, and tools I use on a daily basis to design, build, and ship.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {stacks.map((stack, i) => (
            <motion.div
              key={stack.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 rounded-xl bg-white/10 text-primary">
                  {stack.icon}
                </div>
                <h3 className="text-xl font-bold">{stack.category}</h3>
              </div>
              
              <div className="space-y-6">
                {stack.items.map(item => (
                  <div key={item.name} className="group">
                    <h4 className="text-white font-semibold mb-1 group-hover:text-primary transition-colors">{item.name}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
