import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { ContentHub } from "@/components/sections/content-hub";
import { ToolsStack } from "@/components/sections/tools-stack";
import { Store } from "@/components/sections/store";
import { Newsletter } from "@/components/sections/newsletter";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <ContentHub />
        <ToolsStack />
        <Store />
        <Newsletter />
        <Contact />
      </main>
      <footer className="py-8 text-center text-sm text-gray-500 border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} Alex Rivers. Built with craft.</p>
      </footer>
    </div>
  );
}
