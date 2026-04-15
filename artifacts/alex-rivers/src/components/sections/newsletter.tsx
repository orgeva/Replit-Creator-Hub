import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[hsl(240,10%,10%)] to-[hsl(240,10%,6%)] border border-white/10 p-8 md:p-16 text-center"
        >
          {/* Subtle neon glow behind */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-2xl bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-primary mb-6 inline-block">
              The Weekly Dispatch
            </span>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
              Join 3,000+ designers, developers, and creators.
            </h2>
            
            <p className="text-lg text-muted-foreground mb-10 max-w-xl text-balance">
              A weekly email on designing, coding, and monetizing creative side projects. No fluff, just what's working.
            </p>

            <form onSubmit={handleSubmit} className="w-full max-w-md relative flex items-center mb-6">
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status !== "idle"}
                className="w-full bg-white/5 border border-white/20 rounded-full py-4 pl-6 pr-32 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
              <button
                type="submit"
                disabled={status !== "idle"}
                className="absolute right-2 top-2 bottom-2 bg-white text-black px-6 rounded-full font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : status === "success" ? (
                  <><CheckCircle2 className="w-4 h-4" /> Joined</>
                ) : (
                  <><Send className="w-4 h-4" /> Join</>
                )}
              </button>
            </form>

            <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">
              No spam ever. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
