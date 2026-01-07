import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-primary/20 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for Freelance Projects
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.1] mb-6">
              I Build <span className="text-gradient">Modern Websites</span> & AI Solutions
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Full-Stack Web Developer combining creative frontend design with powerful backend logic and AI chatbot integration to help businesses scale.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <ScrollLink to="projects" smooth={true} duration={500}>
                <Button size="lg" className="w-full sm:w-auto text-base h-12 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                  View Projects <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </ScrollLink>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 rounded-full border-border bg-background/50 hover:bg-secondary/50">
                Download Resume <Download className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-6 text-muted-foreground">
              <span className="text-sm font-medium uppercase tracking-wider">Follow Me</span>
              <div className="h-px w-12 bg-border" />
              <div className="flex gap-4">
                <a href="#" className="hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
                <a href="#" className="hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="hover:text-primary transition-colors"><Mail className="w-5 h-5" /></a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Abstract visual representation of code/tech */}
            <div className="relative z-10 w-full aspect-square max-w-md mx-auto bg-gradient-to-br from-secondary/50 to-background border border-border rounded-3xl p-6 shadow-2xl backdrop-blur-sm">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-500 rounded-2xl rotate-12 opacity-20 blur-xl animate-pulse" />
              <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-purple-500 rounded-full opacity-20 blur-xl" />
              
              <div className="h-full w-full rounded-2xl bg-[#0F1117] border border-border/50 p-6 font-mono text-sm overflow-hidden relative">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="space-y-2 text-blue-300/80">
                  <p><span className="text-purple-400">const</span> <span className="text-yellow-300">developer</span> = <span className="text-purple-400">new</span> <span className="text-blue-400">FullStackDev</span>({`{`}</p>
                  <p className="pl-4">name: <span className="text-green-400">"Notelio"</span>,</p>
                  <p className="pl-4">skills: [<span className="text-green-400">"React"</span>, <span className="text-green-400">"Node"</span>, <span className="text-green-400">"AI"</span>],</p>
                  <p className="pl-4">hardWorker: <span className="text-orange-400">true</span>,</p>
                  <p className="pl-4">coffeeLevel: <span className="text-orange-400">Infinity</span></p>
                  <p>{`}`});</p>
                  <br/>
                  <p><span className="text-purple-400">await</span> developer.<span className="text-blue-400">createAwesomeApp</span>();</p>
                </div>
                
                {/* Floating badges */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute bottom-8 right-8 bg-background/90 backdrop-blur border border-purple-500/30 p-3 rounded-xl shadow-xl flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">AI</div>
                  <div>
                    <div className="text-xs text-muted-foreground">Powered by</div>
                    <div className="font-bold text-sm">OpenAI &amp; Anthropic</div>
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
