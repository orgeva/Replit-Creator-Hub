import { motion } from "framer-motion";
import { ArrowRight, Code } from "lucide-react";
import avatarImg from "@/assets/images/avatar.png";

export function Hero() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden" id="top">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-[hsl(280,65%,60%)]/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
        
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Available for new projects</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-sans tracking-tight mb-6 text-balance leading-tight">
            I design, code, and <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[hsl(280,65%,60%)] to-primary animate-gradient">ship ideas</span> <br />
            on the internet.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
            Alex Rivers is a creative technologist helping brands and creators turn abstract ideas into interactive experiences, content, and tools.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button 
              onClick={() => scrollTo("#contact")}
              className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] flex items-center gap-2 group"
            >
              Work with me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollTo("#projects")}
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-2"
            >
              <Code className="w-4 h-4 text-muted-foreground" />
              Explore my projects
            </button>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col gap-2">
            <p className="text-sm font-mono text-muted-foreground uppercase tracking-widest">Trusted By</p>
            <p className="text-sm text-gray-400">Collaborated with indie creators, early-stage startups, and design teams worldwide.</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full max-w-md mx-auto aspect-square rounded-full border border-white/10 p-4 backdrop-blur-sm bg-white/5">
            <div className="absolute inset-0 rounded-full border border-primary/30 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-2 rounded-full border border-purple-500/30 animate-[spin_15s_linear_infinite_reverse]" />
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <img src={avatarImg} alt="Alex Rivers" className="w-full h-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent mix-blend-overlay" />
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 -left-6 bg-background/80 backdrop-blur-md border border-white/10 p-3 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                <Code className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Creative Tech</p>
                <p className="text-[10px] text-muted-foreground">5+ Years</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
