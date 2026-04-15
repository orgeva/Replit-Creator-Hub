import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Content", href: "#content" },
  { name: "Stack", href: "#stack" },
  { name: "Store", href: "#store" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      const sections = navItems.map((item) => document.querySelector(item.href));
      const scrollPosition = window.scrollY + 100;

      let currentSection = "";
      for (const section of sections) {
        if (section instanceof HTMLElement && section.offsetTop <= scrollPosition) {
          currentSection = `#${section.id}`;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/10 shadow-lg" : "bg-transparent py-4"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <a 
          href="#top" 
          onClick={(e) => handleClick(e, "body")}
          className="font-mono text-xl font-bold tracking-tighter text-white hover:text-primary transition-colors"
        >
          AR<span className="text-primary">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                activeSection === item.href
                  ? "bg-white/10 text-primary shadow-[0_0_15px_rgba(0,200,255,0.2)]"
                  : "text-muted-foreground hover:text-white hover:bg-white/5"
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="md:hidden">
           {/* Mobile menu could go here, keeping simple for now */}
        </div>
      </div>
    </motion.header>
  );
}
