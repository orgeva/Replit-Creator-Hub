import { useState } from "react";
import { motion } from "framer-motion";
import { Twitter, Instagram, Youtube, Github, Linkedin, Copy, Check, ArrowRight } from "lucide-react";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const email = "hello@alexrivers.io";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative border-t border-white/5 bg-black/40">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's build something.</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-md leading-relaxed">
              Have a project, idea, or collab in mind? Let's talk. I'm currently taking on select freelance projects.
            </p>

            <div className="mb-12">
              <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4">Direct Email</p>
              <button 
                onClick={handleCopy}
                className="group flex items-center gap-4 text-xl md:text-3xl font-medium text-white hover:text-primary transition-colors"
              >
                {email}
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                </div>
              </button>
            </div>

            <div>
              <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4">Elsewhere</p>
              <div className="flex gap-4 flex-wrap">
                {[
                  { icon: Twitter, href: "#" },
                  { icon: Instagram, href: "#" },
                  { icon: Youtube, href: "#" },
                  { icon: Github, href: "#" },
                  { icon: Linkedin, href: "#" }
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/30 hover:scale-110 transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-12 backdrop-blur-sm relative overflow-hidden"
          >
            {/* Subtle glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

            <h3 className="text-2xl font-bold mb-8">Send a message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-2">Name</label>
                <input 
                  id="name"
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-400 ml-2">Email</label>
                <input 
                  id="email"
                  type="email" 
                  required
                  placeholder="john@example.com"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-400 ml-2">Message</label>
                <textarea 
                  id="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                />
              </div>
              
              <button
                type="submit"
                disabled={status !== "idle"}
                className="w-full py-4 rounded-2xl bg-white text-black font-bold text-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {status === "submitting" ? (
                  <span className="w-6 h-6 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : status === "success" ? (
                  <><CheckCircle2 className="w-5 h-5" /> Message Sent</>
                ) : (
                  <>Send Message <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
