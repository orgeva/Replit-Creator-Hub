import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, BookOpen, Clock, Users, Star, Zap, Package, ArrowUpRight, CheckCircle } from "lucide-react";
import { useCart } from "@/context/cart-context";

const defaultCourses = [
  {
    id: "course-ship-it",
    title: "Ship It: Launch a Web App in 7 Days",
    description: "The exact process I use to take an idea from zero to deployed product. Covers ideation, design sprints, React + Vite, and launch strategy. No fluff, no theory — just the repeatable system.",
    price: 97,
    originalPrice: 147,
    tags: ["Web Dev", "Launch Strategy"],
    duration: "6.5 hours",
    students: "1,240",
    rating: 4.9,
    reviews: 312,
    level: "Intermediate",
    gradient: "from-blue-500/30 via-cyan-500/20 to-teal-500/30",
    accent: "text-cyan-400",
    badge: "Bestseller",
    includes: ["42 video lessons", "Source code & templates", "Private community access", "Lifetime updates"],
  },
  {
    id: "course-design-systems",
    title: "Design Systems for One-Person Studios",
    description: "Build a scalable design system in Figma that actually works for solo creators. Learn component architecture, token structure, and how to hand off to code without losing your mind.",
    price: 79,
    originalPrice: 119,
    tags: ["Design", "Figma", "Systems"],
    duration: "4.5 hours",
    students: "876",
    rating: 4.8,
    reviews: 198,
    level: "All Levels",
    gradient: "from-purple-500/30 via-violet-500/20 to-indigo-500/30",
    accent: "text-violet-400",
    badge: "New",
    includes: ["35 video lessons", "Figma source file", "Component library kit", "Q&A office hours"],
  },
  {
    id: "course-creator-economics",
    title: "Creator Economics: Monetize What You Know",
    description: "The business side of building in public. How to price your work, sell digital products, grow an email list, and build recurring revenue — without becoming a full-time marketer.",
    price: 67,
    originalPrice: 97,
    tags: ["Business", "Creator Economy"],
    duration: "3.5 hours",
    students: "2,105",
    rating: 4.7,
    reviews: 540,
    level: "Beginner",
    gradient: "from-lime-500/30 via-green-500/20 to-emerald-500/30",
    accent: "text-lime-400",
    badge: "Popular",
    includes: ["28 video lessons", "Revenue calculator spreadsheet", "Email swipe files", "Pricing workshop"],
  },
  {
    id: "course-interaction-design",
    title: "Interaction Design: Motion That Means Something",
    description: "Stop adding animations for the sake of it. This course teaches you how to use Framer Motion to create interactions that guide, delight, and communicate — not just impress.",
    price: 89,
    originalPrice: 129,
    tags: ["Design", "Framer Motion", "UX"],
    duration: "5 hours",
    students: "634",
    rating: 4.9,
    reviews: 156,
    level: "Intermediate",
    gradient: "from-orange-500/30 via-pink-500/20 to-rose-500/30",
    accent: "text-orange-400",
    badge: null,
    includes: ["38 video lessons", "Component playground", "Animation recipe book", "Peer review sessions"],
  },
];

const defaultMerch = [
  {
    id: "merch-tee",
    title: '"Ship It" Heavyweight Tee',
    description: "Wear your bias for action. 100% organic cotton, oversized fit. The phrase that changed how I work, on a shirt you'll actually reach for.",
    price: 38,
    tags: ["Apparel"],
    gradient: "from-slate-700/50 to-slate-600/50",
    accent: "text-cyan-400",
    badge: "Fan Favorite",
    options: ["S", "M", "L", "XL", "2XL"],
  },
  {
    id: "merch-stickers",
    title: "Creative Stack Sticker Pack",
    description: "12 die-cut vinyl stickers featuring tools, memes, and mantras from the Alex Rivers universe. Weatherproof, laptop-safe, and slightly cursed.",
    price: 14,
    tags: ["Stickers"],
    gradient: "from-purple-700/50 to-indigo-600/50",
    accent: "text-violet-400",
    badge: null,
    options: ["One Size"],
  },
  {
    id: "merch-mug",
    title: "The Maker Mug",
    description: "A 15oz ceramic mug that says what we're all thinking. Dishwasher-safe. Perfect for early mornings when the idea hits and the coffee hasn't.",
    price: 22,
    tags: ["Drinkware"],
    gradient: "from-amber-700/50 to-orange-600/50",
    accent: "text-amber-400",
    badge: "Low Stock",
    options: ["White", "Black"],
  },
  {
    id: "merch-notebook",
    title: '"Build in Public" Notebook',
    description: "140 pages of blank canvas for shipping the thing in your head. Lay-flat binding, dot grid interior, and a back-cover manifesto by Alex.",
    price: 29,
    tags: ["Stationery"],
    gradient: "from-teal-700/50 to-cyan-600/50",
    accent: "text-teal-400",
    badge: null,
    options: ["A5", "A4"],
  },
  {
    id: "merch-hoodie",
    title: "Studio Hoodie — Zip-Up",
    description: "The uniform. Midweight fleece, minimal branding, just an 'AR.' logo on the chest. Available in charcoal and navy. Ships worldwide.",
    price: 72,
    tags: ["Apparel"],
    gradient: "from-blue-800/50 to-slate-700/50",
    accent: "text-blue-400",
    badge: "New Drop",
    options: ["S", "M", "L", "XL"],
  },
  {
    id: "merch-deskmat",
    title: "Desk Mat — Minimal Edition",
    description: "900×400mm extended desk mat with a textured surface optimized for mice and keyboards. A clean slate for a cluttered mind.",
    price: 44,
    tags: ["Accessories"],
    gradient: "from-gray-700/50 to-zinc-600/50",
    accent: "text-gray-300",
    badge: null,
    options: ["Standard"],
  },
];

const tabs = ["Courses", "Merchandise"] as const;
type Tab = (typeof tabs)[number];

function CourseCard({ course, index }: { course: (typeof courses)[0]; index: number }) {
  const { addItem, items } = useCart();
  const inCart = items.some(i => i.id === course.id);

  const handleEnroll = () => {
    addItem({
      id: course.id,
      type: "course",
      title: course.title,
      price: course.price,
      originalPrice: course.originalPrice,
      gradient: course.gradient,
      accent: course.accent,
      tags: course.tags,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="group relative"
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10 from-primary/20 to-purple-500/10" />
      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] group-hover:border-white/20 h-full flex flex-col">

        <div className={`relative h-36 bg-gradient-to-br ${course.gradient} flex items-center justify-center overflow-hidden`}>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMC0zMHY2aDZ2LTZoLTZ6TTYgNHY2aDZWNEg2em0wIDMwdjZoNnYtNkg2eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <BookOpen className={`w-14 h-14 ${course.accent} opacity-80 drop-shadow-lg`} />
          {course.badge && (
            <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full bg-black/40 backdrop-blur-sm border border-white/20 ${course.accent}`}>
              {course.badge}
            </span>
          )}
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10">
            <span className="text-xs font-mono text-white">{course.level}</span>
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {course.tags.map(tag => (
              <span key={tag} className="px-2.5 py-0.5 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-gray-400">{tag}</span>
            ))}
          </div>

          <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors leading-snug">{course.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{course.description}</p>

          <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
            <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{course.students} students</span>
            <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />{course.rating} ({course.reviews})</span>
          </div>

          <ul className="space-y-1.5 mb-5">
            {course.includes.map(item => (
              <li key={item} className="flex items-center gap-2 text-xs text-gray-400">
                <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/10">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">${course.price}</span>
              <span className="text-sm text-gray-500 line-through">${course.originalPrice}</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleEnroll}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                inCart
                  ? "bg-green-500/20 border border-green-500/40 text-green-400"
                  : "bg-primary/20 border border-primary/40 text-primary hover:bg-primary hover:text-black"
              }`}
            >
              {inCart ? <><CheckCircle className="w-4 h-4" /> In cart</> : <><Zap className="w-4 h-4" /> Enroll</>}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MerchCard({ item, index }: { item: (typeof merch)[0]; index: number }) {
  const { addItem, items } = useCart();
  const [selectedOption, setSelectedOption] = useState(item.options[0]);

  const cartKey = `${item.id}-${selectedOption}`;
  const inCart = items.some(i => i.id === item.id && i.option === selectedOption);

  const handleAdd = () => {
    addItem({
      id: item.id,
      type: "merch",
      title: item.title,
      price: item.price,
      option: selectedOption,
      gradient: item.gradient,
      accent: item.accent,
      tags: item.tags,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="group relative"
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10 from-white/5 to-white/0" />
      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] group-hover:border-white/20 h-full flex flex-col">

        <div className={`relative h-40 bg-gradient-to-br ${item.gradient} flex items-center justify-center overflow-hidden`}>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMC0zMHY2aDZ2LTZoLTZ6TTYgNHY2aDZWNEg2em0wIDMwdjZoNnYtNkg2eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <Package className={`w-12 h-12 ${item.accent} opacity-80 drop-shadow-lg`} />
          {item.badge && (
            <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full bg-black/40 backdrop-blur-sm border border-white/20 ${item.accent}`}>
              {item.badge}
            </span>
          )}
          <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-300">
            <ArrowUpRight className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {item.tags.map(tag => (
              <span key={tag} className="px-2.5 py-0.5 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-gray-400">{tag}</span>
            ))}
          </div>

          <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors leading-snug">{item.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{item.description}</p>

          {item.options.length > 1 && (
            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-2 font-mono uppercase tracking-wide">Option</p>
              <div className="flex flex-wrap gap-2">
                {item.options.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setSelectedOption(opt)}
                    className={`px-3 py-1.5 text-xs rounded-lg border transition-all duration-200 font-mono ${
                      selectedOption === opt
                        ? "bg-primary/20 border-primary/60 text-primary"
                        : "bg-white/5 border-white/10 text-gray-400 hover:border-white/25"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <span className="text-2xl font-bold text-white">${item.price}</span>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                inCart
                  ? "bg-green-500/20 border border-green-500/40 text-green-400"
                  : "bg-white/10 border border-white/15 text-white hover:bg-white/15 hover:border-white/30"
              }`}
            >
              {inCart ? <><CheckCircle className="w-4 h-4" /> In cart</> : <><ShoppingCart className="w-4 h-4" /> Add to cart</>}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Store() {
  const [activeTab, setActiveTab] = useState<Tab>("Courses");
  const [courses, setCourses] = useState(defaultCourses as typeof defaultCourses);
  const [merch, setMerch] = useState(defaultMerch as typeof defaultMerch);
  const { addItem } = useCart();

  useEffect(() => {
    fetch("/api/products")
      .then(r => r.json())
      .then(data => {
        if (!data.data) return;
        const rows = data.data as any[];
        const fetchedCourses = rows
          .filter(r => r.type === "course")
          .map(r => ({
            id: r.id,
            title: r.title,
            description: r.description,
            price: r.price,
            originalPrice: r.original_price,
            tags: r.tags ?? [],
            duration: r.duration ?? "",
            students: r.students ?? "",
            rating: r.rating ?? 0,
            reviews: r.reviews ?? 0,
            level: r.level ?? "",
            gradient: r.gradient ?? "from-blue-500/30 via-cyan-500/20 to-teal-500/30",
            accent: r.accent ?? "text-cyan-400",
            badge: r.badge ?? null,
            includes: r.includes ?? [],
          }));
        const fetchedMerch = rows
          .filter(r => r.type === "merch")
          .map(r => ({
            id: r.id,
            title: r.title,
            description: r.description,
            price: r.price,
            tags: r.tags ?? [],
            gradient: r.gradient ?? "from-slate-700/50 to-slate-600/50",
            accent: r.accent ?? "text-gray-300",
            badge: r.badge ?? null,
            options: r.options ?? ["One Size"],
          }));
        if (fetchedCourses.length > 0) setCourses(fetchedCourses as any);
        if (fetchedMerch.length > 0) setMerch(fetchedMerch as any);
      })
      .catch(() => {});
  }, []);

  const handleBundle = () => {
    courses.forEach(course => {
      addItem({
        id: course.id,
        type: "course",
        title: course.title,
        price: Math.round(course.price * 0.7),
        originalPrice: course.price,
        gradient: course.gradient,
        accent: course.accent,
        tags: course.tags,
      });
    });
  };

  return (
    <section id="store" className="py-24 relative z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xs font-mono text-primary uppercase tracking-widest">Store</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Learn &amp; gear up</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Everything I've packaged up so you can learn faster, ship better, and look good doing it.
          </p>
        </motion.div>

        <div className="flex items-center gap-2 mb-10 p-1.5 bg-white/5 border border-white/10 rounded-2xl w-fit backdrop-blur-sm">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-6 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                activeTab === tab ? "text-white" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="store-tab-bg"
                  className="absolute inset-0 bg-white/10 rounded-xl border border-white/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {tab === "Courses" ? <BookOpen className="w-4 h-4" /> : <Package className="w-4 h-4" />}
                {tab}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "Courses" && (
            <motion.div
              key="courses"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid md:grid-cols-2 xl:grid-cols-4 gap-6"
            >
              {courses.map((course, i) => (
                <CourseCard key={course.id} course={course} index={i} />
              ))}
            </motion.div>
          )}

          {activeTab === "Merchandise" && (
            <motion.div
              key="merch"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {merch.map((item, i) => (
                <MerchCard key={item.id} item={item} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-purple-500/10 to-lime-500/10 border border-white/10 backdrop-blur-sm flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-xl font-bold mb-1">Bundle &amp; save 30%</h3>
            <p className="text-muted-foreground text-sm">Get all 4 courses together and save over $100. One purchase, everything unlocked forever.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleBundle}
            className="shrink-0 px-8 py-3.5 bg-primary text-black font-bold rounded-xl hover:brightness-110 transition-all duration-200 flex items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Get the full bundle — $229
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
