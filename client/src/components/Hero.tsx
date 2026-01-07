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
      {/* Background Cinematic Image - Right Half */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full -z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&auto=format&fit=crop&q=80" 
            alt="Cinematic Background"
            className="w-full h-full object-cover grayscale-[0.3]"
          />
          {/* Gradient Blending Masks */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617]" />
          <div className="absolute inset-0 bg-[#020617]/20" />
        </motion.div>
      </div>

      {/* Premium Background Elements */}
      <div className="absolute inset-0 overflow-hidden -z-20">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          {/* LEFT SIDE: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/5 border border-blue-500/10 text-blue-400 text-xs font-medium mb-6 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available for new opportunities</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.2] mb-6 tracking-tight text-white">
              Hey, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">Suraj</span> 👋<br />
              <span className="text-slate-200">Full-Stack Web Developer & Web Designer</span>
            </h1>

            <p className="text-base md:text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
              I design and develop modern, responsive websites with powerful backend systems and AI chatbot integrations to help businesses grow online.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <ScrollLink to="contact" smooth={true} duration={500}>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button size="lg" className="w-full sm:w-auto text-sm h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/20 transition-all duration-300">
                    Hire Me <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
              </ScrollLink>
              <ScrollLink to="projects" smooth={true} duration={500}>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-sm h-12 px-6 rounded-xl border-slate-800 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300 text-white">
                    View Projects
                  </Button>
                </motion.div>
              </ScrollLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


