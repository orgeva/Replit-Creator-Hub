import { motion } from "framer-motion";

const stats = [
  { label: "Shipped side projects", value: "10+" },
  { label: "Years in UX & front-end", value: "5+" },
  { label: "Newsletter subscribers", value: "3K+" },
  { label: "Hours of content created", value: "500+" },
];

const focuses = [
  "Building small web tools & experiments",
  "Designing interaction-rich landing pages",
  "Teaching creators how to build on the web"
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-sans">
              Hi, I'm Alex. <br />
              <span className="text-muted-foreground">Designer turned developer.</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
              <p>
                I've been building at the intersection of design and code for over 5 years. I started my career pushing pixels as a graphic designer, fell completely down the rabbit hole of front-end development, and never looked back.
              </p>
              <p>
                Today, I run a one-person creative studio. My days are split between shipping my own side projects, helping early-stage startups find their visual voice, and creating content to teach other creators how to build on the web.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <h3 className="text-sm font-mono text-white mb-4 uppercase tracking-widest">Current Focus</h3>
              <ul className="space-y-3">
                {focuses.map((focus, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {focus}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className={`border rounded-3xl p-6 transition-colors backdrop-blur-sm flex flex-col justify-center min-h-[160px] ${
                  i === 2
                    ? "bg-red-600/20 border-red-500/40 hover:bg-red-600/30 hover:border-red-500/60"
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                }`}
              >
                <p className={`text-4xl md:text-5xl font-bold text-transparent bg-clip-text mb-2 font-mono ${
                  i === 2
                    ? "bg-gradient-to-br from-red-300 to-red-600"
                    : "bg-gradient-to-br from-white to-gray-500"
                }`}>
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground font-medium leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
