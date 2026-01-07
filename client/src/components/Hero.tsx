import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#020617]"
    >
      {/* Premium Background Elements */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.02)_0%,transparent_70%)]" />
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
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/10 text-blue-400 text-sm font-medium mb-8 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>Available for new opportunities</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.1] mb-8 tracking-tight text-white">
              Hey, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">Suraj</span> 👋<br />
              A <span className="text-indigo-400">Full-Stack Web Developer</span> & Web Designer
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
              I design and develop modern, responsive websites with powerful backend systems and AI chatbot integrations to help businesses grow online.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <ScrollLink to="contact" smooth={true} duration={500}>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button size="lg" className="w-full sm:w-auto text-base h-14 px-8 rounded-2xl bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/20 transition-all duration-300">
                    Hire Me <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </ScrollLink>
              <ScrollLink to="projects" smooth={true} duration={500}>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-14 px-8 rounded-2xl border-slate-800 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300">
                    View Projects
                  </Button>
                </motion.div>
              </ScrollLink>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Developer Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Ambient Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/5 rounded-full blur-[100px] -z-10" />
            
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full max-w-[450px]"
            >
              {/* Glassmorphism Card Wrapper */}
              <div className="relative aspect-[4/5] bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-4 shadow-2xl overflow-hidden">
                <div className="w-full h-full rounded-[2rem] overflow-hidden bg-slate-800/50 flex items-center justify-center relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80" 
                    alt="Suraj - Full Stack Developer"
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                  />
                  
                  {/* Overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Tech Badges on Image */}
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div className="space-y-1">
                      <div className="text-white font-bold text-lg">Suraj</div>
                      <div className="text-blue-400 text-sm font-medium">Full-Stack Expert</div>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider">
                      Based in India
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

