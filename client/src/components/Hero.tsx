import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Sparkles, Terminal } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#020617]"
    >
      {/* Premium Background Elements */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.03)_0%,transparent_70%)]" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE: Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>Available for high-impact projects</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.1] mb-8 tracking-tight">
              I Build <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 animate-gradient">Modern Websites</span> & AI Solutions That Grow Businesses
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
              Full-Stack Web Developer crafting high-performance frontend, scalable backend, and AI-powered chatbots designed for conversion and scale.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-12">
              <ScrollLink to="contact" smooth={true} duration={500}>
                <Button size="lg" className="w-full sm:w-auto text-base h-14 px-8 rounded-2xl bg-blue-600 hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)] transition-all duration-300">
                  Hire Me <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </ScrollLink>
              <ScrollLink to="projects" smooth={true} duration={500}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-14 px-8 rounded-2xl border-slate-800 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300">
                  View Projects
                </Button>
              </ScrollLink>
            </div>

            <div className="flex items-center gap-4 text-slate-500">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#020617] bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} 
                      alt="client"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="text-sm font-medium">
                <span className="text-blue-400">Trusted</span> by 20+ businesses globally
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Interactive Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Ambient Glows */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px]" />

            <div className="relative group">
              {/* Animated Gradient Border Overlay */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-[2rem] opacity-30 group-hover:opacity-60 transition duration-500 blur-sm" />
              
              {/* Main Terminal Card */}
              <div className="relative bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-2.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] shadow-[0_0_8px_rgba(255,95,86,0.4)]" />
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] shadow-[0_0_8px_rgba(255,189,46,0.4)]" />
                    <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F] shadow-[0_0_8px_rgba(39,201,63,0.4)]" />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] uppercase tracking-widest text-slate-400 font-mono">
                    <Terminal className="w-3 h-3" />
                    main.ts
                  </div>
                </div>

                <div className="font-mono text-sm md:text-base leading-relaxed space-y-2">
                  <div className="flex gap-4">
                    <span className="text-slate-600 select-none">01</span>
                    <span className="text-purple-400">buildProduct</span>({`{`}
                  </div>
                  <div className="flex gap-4">
                    <span className="text-slate-600 select-none">02</span>
                    <span className="pl-4 text-slate-300">frontend:</span>
                    <span className="text-emerald-400">"React + Tailwind"</span>,
                  </div>
                  <div className="flex gap-4">
                    <span className="text-slate-600 select-none">03</span>
                    <span className="pl-4 text-slate-300">backend:</span>
                    <span className="text-emerald-400">"Node + Express"</span>,
                  </div>
                  <div className="flex gap-4">
                    <span className="text-slate-600 select-none">04</span>
                    <span className="pl-4 text-slate-300">ai:</span>
                    <span className="text-emerald-400">"Smart Chatbots"</span>,
                  </div>
                  <div className="flex gap-4">
                    <span className="text-slate-600 select-none">05</span>
                    <span className="pl-4 text-slate-300">focus:</span>
                    <span className="text-emerald-400">"Conversion & Scale"</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-slate-600 select-none">06</span>
                    {`});`}
                  </div>
                </div>

                {/* Floating Stats UI */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute bottom-6 right-6 bg-blue-600/10 backdrop-blur-xl border border-blue-400/20 p-4 rounded-2xl shadow-2xl flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-blue-300/60 font-bold">AI Status</div>
                    <div className="text-sm font-bold text-white">Optimizing...</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
