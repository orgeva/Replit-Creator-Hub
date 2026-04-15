import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Video, Mic, ArrowRight, Play, FileText } from "lucide-react";

const content = {
  articles: [
    { title: "Designing Interfaces for Side Projects That Ship Fast", tag: "Design", meta: "5 min read" },
    { title: "How I Use Automation to Run a One-Person Studio", tag: "Creator Business", meta: "7 min read" },
    { title: "From Idea to Launch in 7 Days: My Workflow", tag: "Process", meta: "6 min read" },
    { title: "The Indie Hacker's Guide to Visual Storytelling", tag: "Design", meta: "4 min read" },
  ],
  videos: [
    { title: "Building a Design System from Scratch in 2 Hours", tag: "Code", meta: "28 min watch" },
    { title: "My Creative Stack for 2024", tag: "Tools", meta: "15 min watch" },
    { title: "Figma to React: My Full Workflow", tag: "Design + Code", meta: "42 min watch" },
  ],
  talks: [
    { title: "Design + Code: Why the Gap Doesn't Have to Exist", tag: "Frontend Conf 2023", meta: "25 min" },
    { title: "Shipping Side Projects at Startup Speed", tag: "Creator Summit 2024", meta: "20 min" },
    { title: "From Mockup to Deployed: 0 to Launch", tag: "Webflow Workshop", meta: "1.5 hrs" },
  ]
};

export function ContentHub() {
  const [activeTab, setActiveTab] = useState<"articles" | "videos" | "talks">("articles");

  return (
    <section id="content" className="py-24 relative bg-black/30 border-y border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Content & Thoughts</h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              I write, record, and speak about the things I learn while building on the internet.
            </p>
          </div>

          <div className="flex bg-white/5 border border-white/10 rounded-full p-1 backdrop-blur-sm self-start md:self-auto">
            <button
              onClick={() => setActiveTab("articles")}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === "articles" ? "bg-white text-black shadow-md" : "text-gray-400 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2"><FileText className="w-4 h-4" /> Articles</span>
            </button>
            <button
              onClick={() => setActiveTab("videos")}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === "videos" ? "bg-white text-black shadow-md" : "text-gray-400 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2"><Video className="w-4 h-4" /> Videos</span>
            </button>
            <button
              onClick={() => setActiveTab("talks")}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === "talks" ? "bg-white text-black shadow-md" : "text-gray-400 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2"><Mic className="w-4 h-4" /> Talks</span>
            </button>
          </div>
        </motion.div>

        <div className="min-h-[400px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4"
            >
              {content[activeTab].map((item, i) => (
                <a
                  key={i}
                  href="#"
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-mono text-primary uppercase tracking-wider">{item.tag}</span>
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-2 sm:mt-0">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      {activeTab === 'videos' && <Play className="w-4 h-4" />}
                      {activeTab === 'articles' && <BookOpen className="w-4 h-4" />}
                      {activeTab === 'talks' && <Mic className="w-4 h-4" />}
                      {item.meta}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors">
                      <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform" />
                    </div>
                  </div>
                </a>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
