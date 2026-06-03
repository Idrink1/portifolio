import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Menu, X, ExternalLink, Moon, Sun, Monitor, Code, 
  Database, Smartphone, Palette, GraduationCap, Briefcase, 
  Mail, Phone, MapPin, ChevronLeft, ChevronRight, Star,
  Download, Send, Linkedin
} from 'lucide-react';
import { 
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiPostgresql, 
  SiPhp, SiMysql, SiTailwindcss, SiTypescript, SiHtml5, 
  SiCss, SiJavascript, SiBootstrap, SiGit, SiGithub, SiFigma,
  SiX, SiFacebook, SiInstagram
} from 'react-icons/si';

import { useTheme } from '@/components/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

// --- Typewriter Hook ---
function useTypewriter(words: string[], typingSpeed = 150, deletingSpeed = 100, pauseTime = 1000) {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = words[loopNum % words.length];

    if (isDeleting) {
      setText(currentWord.substring(0, text.length - 1));
      timer = setTimeout(() => {}, deletingSpeed);
    } else {
      setText(currentWord.substring(0, text.length + 1));
      timer = setTimeout(() => {}, typingSpeed);
    }

    if (!isDeleting && text === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}

// --- Data ---
const NAV_LINKS = ['Home', 'About', 'Skills', 'Projects', 'Services', 'Resume', 'Contact'];

const SKILLS = {
  Frontend: [
    { name: 'HTML', value: 95, icon: SiHtml5 },
    { name: 'CSS', value: 90, icon: SiCss },
    { name: 'JavaScript', value: 92, icon: SiJavascript },
    { name: 'React', value: 88, icon: SiReact },
    { name: 'Bootstrap', value: 80, icon: SiBootstrap },
    { name: 'Tailwind CSS', value: 85, icon: SiTailwindcss },
  ],
  Backend: [
    { name: 'Node.js', value: 85, icon: SiNodedotjs },
    { name: 'Express.js', value: 82, icon: SiExpress },
    { name: 'PHP', value: 70, icon: SiPhp },
  ],
  Database: [
    { name: 'MongoDB', value: 78, icon: SiMongodb },
    { name: 'MySQL', value: 80, icon: SiMysql },
    { name: 'PostgreSQL', value: 75, icon: SiPostgresql },
  ],
  Other: [
    { name: 'Git', value: 90, icon: SiGit },
    { name: 'GitHub', value: 88, icon: SiGithub },
    { name: 'Figma', value: 75, icon: SiFigma },
  ]
};

const SERVICES = [
  { title: 'Web Development', desc: 'Building responsive websites with modern tools.', icon: Monitor },
  { title: 'Mobile App Dev', desc: 'Android and iOS applications using cross-platform tech.', icon: Smartphone },
  { title: 'UI/UX Design', desc: 'Modern, attractive, and intuitive user interfaces.', icon: Palette },
  { title: 'Database Mgmt', desc: 'Design, optimization, and scaling of robust databases.', icon: Database },
];

const PROJECTS = [
  { id: 1, title: 'SmartPark PSSMS', desc: 'Smart parking management system.', tech: ['React', 'Node.js', 'MongoDB'], category: 'Web' },
  { id: 2, title: 'E-Commerce Website', desc: 'Full featured online store with payment gateway.', tech: ['React', 'Express', 'PostgreSQL'], category: 'Web' },
  { id: 3, title: 'Hospital Management', desc: 'Patient records & appointments system.', tech: ['PHP', 'MySQL'], category: 'Web' },
  { id: 4, title: 'Portfolio Website', desc: 'Personal developer portfolio with sleek animations.', tech: ['React', 'Tailwind CSS', 'TypeScript'], category: 'Web' },
];

const TESTIMONIALS = [
  { name: 'Alice Johnson', text: 'Exceptional work. Delivered beyond expectations with incredible attention to detail.' },
  { name: 'Mark Smith', text: 'A true professional. Clean code, great design, and seamless communication.' },
  { name: 'Sarah Lee', text: 'Transformed our vision into a stunning digital product. Highly recommended!' },
];

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

// --- Components ---

function Counter({ end, suffix = '', label }: { end: number, suffix?: string, label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center p-6 border-b-2 border-primary bg-card/50 backdrop-blur rounded-t-lg">
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">{label}</div>
    </div>
  );
}

function SkillBar({ name, value, Icon }: { name: string, value: number, Icon: any }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex items-center justify-between mb-1">
        <span className="flex items-center gap-2 text-sm font-medium">
          <Icon className="text-primary" /> {name}
        </span>
        <span className="text-xs text-muted-foreground">{value}%</span>
      </div>
      <div className="h-2 w-full bg-secondary/20 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('Home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', subject: '', message: '' }
  });

  const typedText = useTypewriter(['Full Stack Developer', 'UI/UX Designer', 'Tech Enthusiast']);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = NAV_LINKS.map(link => document.getElementById(link.toLowerCase()));
      const scrollPos = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    form.reset();
  };

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx(prev => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden selection:bg-primary/30 font-sans">
      
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <div className="text-xl md:text-2xl font-black tracking-tighter text-primary">
            DREAM CHASER<span className="text-foreground">.</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {NAV_LINKS.map(link => (
              <button 
                key={link} 
                onClick={() => scrollTo(link)}
                className={`text-sm font-medium transition-colors hover:text-primary ${activeSection === link ? 'text-primary' : 'text-muted-foreground'}`}
              >
                {link}
              </button>
            ))}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6">
              {NAV_LINKS.map(link => (
                <button 
                  key={link} 
                  onClick={() => scrollTo(link)}
                  className={`text-2xl font-bold text-left ${activeSection === link ? 'text-primary' : 'text-foreground'}`}
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] mix-blend-screen" />
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h2 className="text-primary font-mono text-lg mb-4">Hello World, I'm</h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 leading-tight">
              DREAM CHASER.
            </h1>
            <div className="text-2xl md:text-4xl font-bold text-muted-foreground mb-6 h-[40px]">
              I am a <span className="text-foreground">{typedText}</span>
              <span className="animate-pulse">|</span>
            </div>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              I build exceptional and accessible digital experiences for the web. 
              Currently focused on building accessible, human-centered products.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25" onClick={() => scrollTo('contact')}>
                Hire Me
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base border-primary text-primary hover:bg-primary/10">
                <Download className="mr-2 h-5 w-5" /> Download CV
              </Button>
            </div>

            <div className="flex items-center gap-6">
              {[SiGithub, Linkedin, SiX, SiFacebook, SiInstagram].map((Icon, i) => (
                <a key={i} href="#" className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110">
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-card/30">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-primary/20 rounded-2xl transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
              <div className="relative aspect-square md:aspect-[4/5] bg-gradient-to-br from-card to-background border border-border rounded-2xl overflow-hidden flex items-center justify-center">
                {/* Image Placeholder */}
                <div className="text-muted-foreground font-mono text-xl opacity-50 flex flex-col items-center">
                  <Monitor className="h-24 w-24 mb-4" />
                  [Profile Image]
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hello! My name is Dream Chaser and I enjoy creating things that live on the internet. 
                My interest in web development started back in 2020 when I decided to try editing custom 
                Tumblr themes — turns out hacking together a custom reblog button taught me a lot about HTML & CSS!
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, 
                and a huge corporation. My main focus these days is building accessible, inclusive products and digital experiences.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary font-medium"><MapPin className="h-5 w-5" /> Location</div>
                  <p className="text-muted-foreground">Kigali, RWANDA</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary font-medium"><Mail className="h-5 w-5" /> Email</div>
                  <p className="text-muted-foreground">isaacidrink1@gmail.com</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary font-medium"><GraduationCap className="h-5 w-5" /> Degree</div>
                  <p className="text-muted-foreground">BSc Computer Science</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary font-medium"><Briefcase className="h-5 w-5" /> Experience</div>
                  <p className="text-muted-foreground">3+ Years</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16 justify-end"
          >
            <div className="h-px bg-border flex-1 max-w-xs" />
            <h2 className="text-3xl md:text-4xl font-bold">Skills & Tools</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(SKILLS).map(([category, skills], idx) => (
              <motion.div 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card p-6 rounded-2xl border border-border"
              >
                <h3 className="text-xl font-bold mb-6 text-primary">{category}</h3>
                <div className="space-y-4">
                  {skills.map(skill => (
                    <SkillBar key={skill.name} name={skill.name} value={skill.value} Icon={skill.icon} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-card/30">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold">My Services</h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-card p-8 rounded-2xl border border-border hover:border-primary/50 transition-colors"
              >
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <service.icon className="h-12 w-12 text-primary mb-6 transform group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16 justify-end"
          >
            <div className="h-px bg-border flex-1 max-w-xs" />
            <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group rounded-2xl border border-border overflow-hidden bg-card"
              >
                <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  {/* Image Placeholder */}
                  <Code className="h-20 w-20 text-primary/50" />
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                    <Button size="icon" variant="secondary" className="rounded-full h-12 w-12">
                      <ExternalLink className="h-5 w-5" />
                    </Button>
                    <Button size="icon" variant="secondary" className="rounded-full h-12 w-12">
                      <SiGithub className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground mb-6">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="px-3 py-1 bg-secondary/10 text-secondary text-sm rounded-full font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume / Timeline Section */}
      <section id="resume" className="py-24 bg-card/30">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold">Resume</h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Education</h3>
              </div>
              <div className="space-y-8 border-l-2 border-primary/30 ml-4 pl-8">
                <div className="relative">
                  <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                  <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">2022 - 2024</span>
                  <h4 className="text-xl font-bold mb-1">Bachelor's Degree in CS</h4>
                  <p className="text-muted-foreground">University of Technology</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                  <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">2020 - 2022</span>
                  <h4 className="text-xl font-bold mb-1">Diploma in Software Development</h4>
                  <p className="text-muted-foreground">Tech Institute</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Experience</h3>
              </div>
              <div className="space-y-8 border-l-2 border-primary/30 ml-4 pl-8">
                <div className="relative">
                  <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                  <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">2023 - Present</span>
                  <h4 className="text-xl font-bold mb-1">Backend Developer</h4>
                  <p className="text-muted-foreground">TechCorp Inc.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                  <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">2022 - 2023</span>
                  <h4 className="text-xl font-bold mb-1">Frontend Developer Intern</h4>
                  <p className="text-muted-foreground">Creative Agency</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-xl font-bold mb-6">Certifications</h3>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-lg">
                <SiReact className="text-[#61DAFB]" /> React Certification
              </div>
              <div className="flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-lg">
                <SiJavascript className="text-[#F7DF1E]" /> JavaScript Algorithms
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Counter end={50} suffix="+" label="Projects" />
            <Counter end={20} suffix="+" label="Clients" />
            <Counter end={3} suffix="+" label="Years Exp." />
            <Counter end={100} suffix="%" label="Satisfaction" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card/30 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Client Testimonials</h2>
            <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
          </motion.div>

          <div className="relative h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIdx}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute w-full px-12"
              >
                <div className="flex justify-center mb-6 text-[#FFD700]">
                  {[1,2,3,4,5].map(star => <Star key={star} className="fill-current w-6 h-6" />)}
                </div>
                <p className="text-xl md:text-2xl italic text-muted-foreground mb-8">
                  "{TESTIMONIALS[testimonialIdx].text}"
                </p>
                <h4 className="font-bold text-lg">{TESTIMONIALS[testimonialIdx].name}</h4>
              </motion.div>
            </AnimatePresence>
            
            <button 
              onClick={() => setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setTestimonialIdx(i)}
                className={`w-3 h-3 rounded-full transition-colors ${i === testimonialIdx ? 'bg-primary' : 'bg-border'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6">Let's talk about your project</h3>
              <p className="text-muted-foreground mb-8">
                Feel free to reach out for collaborations or just a friendly hello. 
                I'm currently open to new opportunities.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="font-medium">isaacidrink1@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Phone</div>
                    <div className="font-medium">+250 795581866</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Location</div>
                    <div className="font-medium">Kigali, RWANDA</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                {[SiGithub, Linkedin, SiX].map((Icon, i) => (
                  <a key={i} href="#" className="h-10 w-10 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-2xl border border-border"
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" className="bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input placeholder="Project Inquiry" className="bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Hello, I'd like to talk about..." className="min-h-[120px] bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full h-12 text-base">
                    <Send className="mr-2 h-5 w-5" /> Send Message
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-black tracking-tighter text-primary">
              DREAM CHASER<span className="text-foreground">.</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-muted-foreground">
              {NAV_LINKS.map(link => (
                <button key={link} onClick={() => scrollTo(link)} className="hover:text-primary transition-colors">
                  {link}
                </button>
              ))}
            </div>
            
            <div className="text-muted-foreground text-sm text-center md:text-right">
              © 2024 DREAM CHASER. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
