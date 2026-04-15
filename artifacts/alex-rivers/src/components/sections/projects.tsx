import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import imgSignalboard from "@/assets/images/project-signalboard.png";
import imgPixellab from "@/assets/images/project-pixellab.png";
import imgFlownotes from "@/assets/images/project-flownotes.png";
import imgLaunchpad from "@/assets/images/project-launchpad.png";
import imgTypespark from "@/assets/images/project-typespark.png";

const projects = [
  {
    title: "Signalboard",
    description: "AAAA dashboard for creators to track content performance across platforms.",
    tags: ["Web App", "Analytics"],
    image: imgSignalboard,
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "PixelLab",
    description: "A landing page system for quickly launching A/B-tested campaigns.",
    tags: ["Design System", "Marketing"],
    image: imgPixellab,
    color: "from-teal-500/20 to-blue-500/20"
  },
  {
    title: "FlowNotes",
    description: "A lightweight note-taking web app for visual thinkers.",
    tags: ["Web App", "Productivity"],
    image: imgFlownotes,
    color: "from-lime-500/20 to-emerald-500/20"
  },
  {
    title: "Launchpad Kit",
    description: "A Notion + Figma template system for shipping side projects fast.",
    tags: ["Templates", "Creator Business"],
    image: imgLaunchpad,
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "TypeSpark",
    description: "A generative typography playground built with p5.js.",
    tags: ["Creative Code", "Design"],
    image: imgTypespark,
    color: "from-orange-500/20 to-red-500/20"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Selected Work</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A collection of products, tools, and experiments I've built. Most of these started as a scratch to my own itch.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-white/0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] group-hover:border-white/20 h-full flex flex-col">
                
                <div className={`relative h-48 md:h-64 overflow-hidden bg-gradient-to-br ${project.color} p-4`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-top rounded-xl shadow-2xl transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-50 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-gray-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mt-auto">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
