import { motion } from "framer-motion";
import { 
  Terminal, Code2, Smartphone, Cpu, Database, 
  Github, Linkedin, Mail, Phone, ExternalLink, Send,
  ChevronRight, MapPin, Calendar, Briefcase, GraduationCap
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateMessage } from "@/hooks/use-messages";
import { SectionHeading } from "@/components/SectionHeading";

// Local schema for form validation matching the backend schema
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function Portfolio() {
  const { mutate: sendMessage, isPending } = useCreateMessage();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" }
  });

  const onSubmit = (data: FormData) => {
    sendMessage(data, {
      onSuccess: () => form.reset()
    });
  };

  const navItems = [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/20">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.15]" />
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-accent/20 blur-[150px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 glass-card border-x-0 border-t-0 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="text-xl font-bold font-display tracking-tight text-foreground flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center border border-primary/30">
              PJ
            </span>
            Prafful Jha
          </a>
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a 
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
          >
            Hire Me
          </a>
        </div>
      </nav>

      <main className="relative z-10 pt-20">
        {/* HERO SECTION */}
        <section className="min-h-[90vh] flex flex-col justify-center max-w-7xl mx-auto px-6 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new opportunities
            </div>
            
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold text-foreground leading-[1.1] mb-6">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300 text-glow">Android</span> <br />
              Experiences.
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-10 max-w-2xl font-light">
              I'm <strong className="text-foreground font-semibold">Prafful Jha</strong>, a Software Development Engineer specializing in native Android, Clean Architecture, and high-performance mobile applications.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-foreground text-background font-semibold hover:bg-foreground/90 transition-all hover:-translate-y-1 shadow-xl shadow-foreground/10"
              >
                Get in Touch <ChevronRight className="w-4 h-4" />
              </a>
              <div className="flex items-center gap-3 ml-2">
                <a href="https://www.linkedin.com/in/prafful-jha-54b722171/" target="_blank" rel="noreferrer" className="p-4 rounded-xl glass-card text-muted-foreground hover:text-primary hover:border-primary/50 transition-all hover:-translate-y-1">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:praffuljha1234@gmail.com" className="p-4 rounded-xl glass-card text-muted-foreground hover:text-primary hover:border-primary/50 transition-all hover:-translate-y-1">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="tel:6306819255" className="p-4 rounded-xl glass-card text-muted-foreground hover:text-primary hover:border-primary/50 transition-all hover:-translate-y-1">
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-24 bg-secondary/30 border-y border-border/40">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading 
              title="Work Experience" 
              subtitle="My professional journey in building scalable Android applications." 
            />

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              
              {/* Experience Item 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 md:p-8 rounded-2xl group-hover:border-primary/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <h3 className="font-bold text-xl text-foreground">Hashmint Technology</h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-medium">
                      <Calendar className="w-3 h-3" /> May 2025 - Feb 2026
                    </span>
                  </div>
                  <div className="text-primary font-medium mb-4 flex items-center gap-2">
                    Software Development Engineer <span className="w-1 h-1 rounded-full bg-border"></span> <span className="text-muted-foreground text-sm flex items-center gap-1"><MapPin className="w-3 h-3"/> Bengaluru</span>
                  </div>
                  <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span>Migrated legacy Android app to multi-module Clean Architecture.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span>Android Automotive & AOSP engineering integrations.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span>Implemented Kotlin Coroutines & Flow for asynchronous tasks.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span>Established Unit testing standards using JUnit and Mockito.</span>
                    </li>
                  </ul>
                </div>
              </motion.div>

              {/* Experience Item 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-secondary text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 md:p-8 rounded-2xl group-hover:border-primary/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <h3 className="font-bold text-xl text-foreground">Deskfactors Technology</h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-medium">
                      <Calendar className="w-3 h-3" /> Mar 2022 - May 2025
                    </span>
                  </div>
                  <div className="text-primary font-medium mb-4 flex items-center gap-2">
                    Software Engineer - Android <span className="w-1 h-1 rounded-full bg-border"></span> <span className="text-muted-foreground text-sm flex items-center gap-1"><MapPin className="w-3 h-3"/> Bengaluru</span>
                  </div>
                  <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span>Built native Android applications with Kotlin and Jetpack Compose.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span>Designed systems using MVVM and Clean Architecture principles.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span>Optimized UI performance and implemented offline-first syncing via Room/Retrofit.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span>Managed complex background processing using WorkManager.</span>
                    </li>
                  </ul>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Featured Projects" 
            subtitle="Showcasing technical depth and architecture patterns." 
          />
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group glass-card rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="h-48 bg-secondary/50 relative overflow-hidden flex items-center justify-center p-6 border-b border-border/50">
                <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                <Smartphone className="w-20 h-20 text-primary/40 relative z-10 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-foreground">Recipe Search App</h3>
                  <a 
                    href="https://github.com/PraffulJha/RecipeApp" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2 rounded-full bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-muted-foreground mb-6 line-clamp-3">
                  A modern, offline-first Android application built entirely with Jetpack Compose. Utilizes MVVM combined with Unidirectional Data Flow (UDF) for predictable state management, and Room database for robust offline caching.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Jetpack Compose", "MVVM + UDF", "Room DB", "Coroutines"].map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 bg-secondary/30 border-y border-border/40">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading 
              title="Technical Arsenal" 
              subtitle="The tools and technologies I use to bring ideas to life." 
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Smartphone className="w-6 h-6" />,
                  title: "Mobile Engineering",
                  skills: ["Kotlin", "Java", "Android SDK", "Jetpack Compose", "Android Automotive", "AOSP"]
                },
                {
                  icon: <Cpu className="w-6 h-6" />,
                  title: "Architecture & Design",
                  skills: ["MVVM", "Clean Architecture", "MVI", "Unidirectional Data Flow (UDF)"]
                },
                {
                  icon: <Terminal className="w-6 h-6" />,
                  title: "Concurrency & Systems",
                  skills: ["Kotlin Coroutines", "Flow", "Multithreading", "WorkManager"]
                },
                {
                  icon: <Database className="w-6 h-6" />,
                  title: "Data & Networking",
                  skills: ["Room Database", "Retrofit", "OkHttp", "REST APIs", "Offline-first Sync"]
                },
                {
                  icon: <Code2 className="w-6 h-6" />,
                  title: "Testing & DevOps",
                  skills: ["JUnit", "Mockito", "Git", "CI/CD", "Gradle Build System"]
                }
              ].map((category, idx) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl hover:border-primary/40 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 border border-primary/20">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-lg bg-secondary text-muted-foreground text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="py-24 max-w-7xl mx-auto px-6">
          <SectionHeading title="Education" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl max-w-3xl flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center shrink-0 border border-border">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h3 className="text-2xl font-bold text-foreground">Dr. A.P.J Abdul Kalam Technical University</h3>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                  2018 - 2022
                </span>
              </div>
              <p className="text-lg text-foreground font-medium mb-2">Bachelor of Technology in Computer Science</p>
              <p className="text-muted-foreground">Graduated with a CGPA of 7.14</p>
            </div>
          </motion.div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 bg-secondary/30 border-t border-border/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16">
              
              <div>
                <SectionHeading 
                  title="Let's Connect" 
                  subtitle="I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!" 
                />
                
                <div className="space-y-6 mt-8">
                  <a href="mailto:praffuljha1234@gmail.com" className="flex items-center gap-4 group p-4 rounded-2xl glass-card hover:border-primary/40 transition-all">
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Email</p>
                      <p className="text-lg text-foreground font-semibold">praffuljha1234@gmail.com</p>
                    </div>
                  </a>
                  
                  <a href="tel:6306819255" className="flex items-center gap-4 group p-4 rounded-2xl glass-card hover:border-primary/40 transition-all">
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Phone</p>
                      <p className="text-lg text-foreground font-semibold">+91 6306819255</p>
                    </div>
                  </a>

                  <a href="https://www.linkedin.com/in/prafful-jha-54b722171/" target="_blank" rel="noreferrer" className="flex items-center gap-4 group p-4 rounded-2xl glass-card hover:border-primary/40 transition-all">
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">LinkedIn</p>
                      <p className="text-lg text-foreground font-semibold flex items-center gap-2">
                        Prafful Jha <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px]" />
                
                <h3 className="text-2xl font-bold text-foreground mb-6">Send a Message</h3>
                
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <input
                      {...form.register("name")}
                      id="name"
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                      placeholder="John Doe"
                    />
                    {form.formState.errors.name && (
                      <p className="text-destructive text-sm mt-1.5">{form.formState.errors.name.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <input
                      {...form.register("email")}
                      id="email"
                      type="email"
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                      placeholder="john@example.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-destructive text-sm mt-1.5">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <textarea
                      {...form.register("message")}
                      id="message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 resize-none"
                      placeholder="Hi Prafful, I'd like to talk about..."
                    ></textarea>
                    {form.formState.errors.message && (
                      <p className="text-destructive text-sm mt-1.5">{form.formState.errors.message.message}</p>
                    )}
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold bg-gradient-to-r from-primary to-emerald-500 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none transition-all duration-200"
                  >
                    {isPending ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></span>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Message <Send className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-border/40 bg-background">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Prafful Jha. Designed and Built with modern web technologies.
        </p>
      </footer>
    </div>
  );
}
