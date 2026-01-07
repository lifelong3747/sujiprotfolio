import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillBadge } from "@/components/SkillBadge";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { 
  Code, Layout, Smartphone, Database, Server, Cpu, 
  Globe, Bot, MessageSquare, Brain, Terminal, Layers,
  Github, Mail, Code2
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const skills = [
    { name: "React", icon: <Code className="w-4 h-4"/> },
    { name: "TypeScript", icon: <Terminal className="w-4 h-4"/> },
    { name: "Tailwind CSS", icon: <Layout className="w-4 h-4"/> },
    { name: "Next.js", icon: <Globe className="w-4 h-4"/> },
    { name: "Node.js", icon: <Server className="w-4 h-4"/> },
    { name: "PostgreSQL", icon: <Database className="w-4 h-4"/> },
    { name: "OpenAI API", icon: <Brain className="w-4 h-4"/> },
    { name: "LangChain", icon: <Bot className="w-4 h-4"/> },
  ];

  const services = [
    {
      title: "Web Development",
      description: "Custom, high-performance websites built with React and modern technologies to showcase your brand.",
      icon: <Layout className="w-7 h-7" />,
    },
    {
      title: "Full-Stack Applications",
      description: "Robust and scalable web applications with secure backends, databases, and authentication.",
      icon: <Layers className="w-7 h-7" />,
    },
    {
      title: "AI Integrations",
      description: "Leverage the power of LLMs to create smart chatbots, content generators, and automation tools.",
      icon: <Brain className="w-7 h-7" />,
    },
    {
      title: "Mobile Responsive",
      description: "Applications that work perfectly on any device, ensuring a seamless user experience everywhere.",
      icon: <Smartphone className="w-7 h-7" />,
    }
  ];

  const projects = [
    {
      title: "AI Content Generator",
      description: "A SaaS platform helping marketers generate SEO-optimized blog posts using GPT-4. Features include tone selection, keyword analysis, and export to CMS.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60", // AI/tech abstract
      tags: ["React", "OpenAI", "Node.js", "Stripe"],
      demoLink: "#",
      repoLink: "#",
    },
    {
      title: "E-Commerce Dashboard",
      description: "Comprehensive admin dashboard for online stores. Real-time analytics, inventory management, and order processing with beautiful data visualization.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60", // Dashboard/analytics
      tags: ["Next.js", "TypeScript", "Recharts", "Supabase"],
      demoLink: "#",
      repoLink: "#",
    },
    {
      title: "Smart Chatbot Widget",
      description: "Embeddable customer support chatbot that learns from documentation. Handles 60% of common queries automatically reducing support ticket volume.",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&auto=format&fit=crop&q=60", // Robot/AI
      tags: ["React", "Vector DB", "Python", "FastAPI"],
      demoLink: "#",
      repoLink: "#",
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />

        {/* About / Skills Section */}
        <section id="about" className="section-padding bg-secondary/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <SectionHeading 
                  title="About Me" 
                  subtitle="Who I Am" 
                  align="left"
                />
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    I'm a passionate Full-Stack Developer with a specialized focus on building AI-powered web applications. My journey began with a curiosity for how things work on the web, which quickly evolved into a career building complex systems.
                  </p>
                  <p>
                    I believe that the future of web development lies at the intersection of great UX and intelligent automation. I don't just build websites; I build digital solutions that solve real business problems.
                  </p>
                  <p>
                    When I'm not coding, you can find me exploring the latest in LLMs, contributing to open source, or brewing the perfect cup of coffee.
                  </p>
                </div>
              </motion.div>

              <div id="skills">
                <SectionHeading 
                  title="Tech Stack" 
                  subtitle="My Arsenal" 
                  align="left"
                />
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <SkillBadge 
                      key={skill.name} 
                      name={skill.name} 
                      icon={skill.icon} 
                      delay={index} 
                    />
                  ))}
                </div>

                <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20">
                  <h4 className="flex items-center gap-2 font-bold text-xl mb-2 text-foreground">
                    <Cpu className="text-blue-400" /> Current Focus
                  </h4>
                  <p className="text-muted-foreground">
                    Deeply diving into Agentic AI workflows and building autonomous web agents that can perform complex tasks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section-padding relative">
          <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/2 bg-purple-600/10 rounded-full blur-[100px]" />
          
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeading title="What I Do" subtitle="Services" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <ServiceCard 
                  key={service.title}
                  {...service}
                  delay={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section-padding bg-secondary/20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeading title="Recent Work" subtitle="Portfolio" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <ProjectCard 
                  key={project.title}
                  {...project}
                  delay={index}
                />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <a href="#" className="inline-flex items-center text-primary font-medium hover:underline">
                View Github Profile <Github className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* AI Solutions Section */}
        <section id="ai-solutions" className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 -z-10" />
          <div className="container mx-auto px-4 md:px-6">
            <div className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
                    <Bot className="w-4 h-4" /> AI-First Development
                  </div>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                    Ready to integrate AI into your business?
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    I specialize in building custom AI solutions, from RAG (Retrieval-Augmented Generation) chatbots trained on your data to automated workflow agents. Don't get left behind in the AI revolution.
                  </p>
                  <ul className="space-y-4 mb-8">
                    {[
                      "Custom ChatGPT-like assistants",
                      "Automated content generation pipelines",
                      "Smart data extraction & analysis",
                      "Voice-enabled applications"
                    ].map(item => (
                      <li key={item} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                          <Code2 className="w-3 h-3" />
                        </div>
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="relative">
                  <div className="bg-[#0F1117] border border-border rounded-xl p-4 shadow-xl">
                    <div className="flex items-center gap-3 border-b border-border pb-4 mb-4">
                      <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">AI Assistant</div>
                        <div className="text-xs text-green-400 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> Online
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4 text-sm font-mono">
                      <div className="bg-secondary/50 p-3 rounded-lg rounded-tl-none max-w-[85%]">
                        How can I help you automate your business today?
                      </div>
                      <div className="bg-blue-600/20 text-blue-100 p-3 rounded-lg rounded-tr-none max-w-[85%] ml-auto">
                        I need a chatbot that can answer questions about my PDF documents.
                      </div>
                      <div className="bg-secondary/50 p-3 rounded-lg rounded-tl-none max-w-[85%]">
                        <p className="mb-2">I can build that for you using:</p>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                          <li>LangChain for orchestration</li>
                          <li>Pinecone for vector storage</li>
                          <li>OpenAI GPT-4 for reasoning</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-border flex gap-2">
                      <div className="h-8 flex-1 bg-secondary/30 rounded flex items-center px-3 text-xs text-muted-foreground">Type a message...</div>
                      <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center text-white"><MessageSquare className="w-4 h-4" /></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeading title="Get In Touch" subtitle="Contact Me" />
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <h3 className="text-2xl font-bold font-heading">Let's talk about your project</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you have a specific project in mind or just want to explore what's possible with modern web tech and AI, I'd love to hear from you.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Email</h4>
                      <p className="text-muted-foreground">hello@notelio.dev</p>
                      <p className="text-sm text-muted-foreground mt-1">Response time: &lt; 24 hours</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Socials</h4>
                      <p className="text-muted-foreground">Connect with me on LinkedIn or Twitter for quicker chat.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-3">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
