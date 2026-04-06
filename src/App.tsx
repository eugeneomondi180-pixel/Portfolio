/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  GraduationCap, 
  User, 
  Briefcase, 
  ExternalLink,
  ChevronDown,
  Terminal,
  Cpu,
  Globe
} from "lucide-react";
import { useEffect, useState } from "react";

const GlitterBackground = () => {
  const [particles, setParticles] = useState<{ id: number; left: string; top: string; size: string; duration: string; delay: string }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      duration: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 5}s`,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-black overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute bg-white rounded-full opacity-0"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animation: `glitter-fade ${p.duration} infinite ${p.delay}`,
            boxShadow: '0 0 10px 1px rgba(255, 255, 255, 0.8)',
          }}
        />
      ))}
      <style>{`
        @keyframes glitter-fade {
          0%, 100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-white tracking-tighter"
        >
          EO<span className="text-blue-500">.</span>
        </motion.div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          {["About", "Education", "Skills", "Projects", "Contact"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-blue-400 uppercase bg-blue-400/10 rounded-full border border-blue-400/20">
            Computer Science Student @ MMUST
          </span>
          <h1 className="text-5xl md:text-8xl font-extrabold text-white mb-6 tracking-tight">
            Eugene <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Otieno</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Aspiring Software Engineer and 1st Year Computer Science Student at Masinde Muliro University of Science and Technology. Passionate about building impactful technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors"
            >
              Get in Touch
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 bg-white/5 text-white font-bold rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
            >
              View Projects
            </motion.a>
          </div>
        </motion.div>
      </div>
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 text-blue-400 font-bold uppercase tracking-widest text-sm">
              <User size={18} />
              <span>About Me</span>
            </div>
            <h2 className="text-4xl font-bold text-white leading-tight">
              A First-Year Journey into the World of <span className="text-blue-500">Computing</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              I am currently pursuing my Bachelor's degree in Computer Science at Masinde Muliro University of Science and Technology (MMUST). As a first-year student, I am diving deep into the fundamentals of programming, algorithms, and system design.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My goal is to leverage technology to solve real-world problems and contribute to the growing tech ecosystem in Kenya and beyond. I am constantly learning and exploring new frameworks and languages.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center p-12">
              <div className="grid grid-cols-2 gap-6 w-full h-full">
                <div className="bg-white/5 rounded-2xl p-6 flex flex-col justify-center items-center border border-white/5">
                  <Terminal className="text-blue-400 mb-3" size={32} />
                  <span className="text-white font-bold">Coding</span>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 flex flex-col justify-center items-center border border-white/5">
                  <Cpu className="text-purple-400 mb-3" size={32} />
                  <span className="text-white font-bold">Systems</span>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 flex flex-col justify-center items-center border border-white/5">
                  <Globe className="text-green-400 mb-3" size={32} />
                  <span className="text-white font-bold">Web</span>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 flex flex-col justify-center items-center border border-white/5">
                  <Code2 className="text-yellow-400 mb-3" size={32} />
                  <span className="text-white font-bold">Logic</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-24 relative z-10 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">
            <GraduationCap size={18} />
            <span>Education</span>
          </div>
          <h2 className="text-4xl font-bold text-white">Academic Path</h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l border-white/10 space-y-12"
          >
            <div className="relative">
              <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-blue-500 border-4 border-black" />
              <div className="space-y-2">
                <span className="text-blue-400 font-bold text-sm">2025 - Present</span>
                <h3 className="text-xl font-bold text-white">B.Sc. in Computer Science</h3>
                <p className="text-gray-400">Masinde Muliro University of Science and Technology (MMUST)</p>
                <p className="text-sm text-gray-500 italic">Currently in First Year, First Semester</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: "Python", level: "Beginner", icon: <Terminal size={20} /> },
    { name: "C Programming", level: "Learning", icon: <Cpu size={20} /> },
    { name: "HTML & CSS", level: "Intermediate", icon: <Globe size={20} /> },
    { name: "JavaScript", level: "Learning", icon: <Code2 size={20} /> },
    { name: "UI Design", level: "Exploring", icon: <User size={20} /> },
  ];

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">
            <Code2 size={18} />
            <span>Skills</span>
          </div>
          <h2 className="text-4xl font-bold text-white">Technical Toolkit</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold">{skill.name}</h3>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">{skill.level}</span>
                </div>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.level === "Intermediate" ? "60%" : skill.level === "Learning" ? "30%" : "20%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-blue-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Personal Portfolio",
      description: "A responsive portfolio website built with React and Tailwind CSS to showcase my journey as a CS student.",
      tags: ["React", "Tailwind", "Motion"],
      link: "#"
    },
    {
      title: "Student Management System",
      description: "A simple command-line tool built in Python to manage student records and grades.",
      tags: ["Python", "CLI"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 relative z-10 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">
            <Briefcase size={18} />
            <span>Projects</span>
          </div>
          <h2 className="text-4xl font-bold text-white">Featured Work</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group p-8 rounded-3xl bg-black border border-white/10 hover:border-blue-500/50 transition-all"
            >
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">{project.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-400 rounded-full border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
              <a href={project.link} className="inline-flex items-center gap-2 text-white font-bold hover:gap-3 transition-all">
                View Project <ExternalLink size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-blue-600 to-purple-700 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight">
              Let's build something <br /> amazing together.
            </h2>
            <p className="text-blue-100 text-lg mb-12 max-w-xl mx-auto">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="mailto:eugeneomondi180@gmail.com"
                className="p-4 bg-white text-blue-600 rounded-2xl hover:bg-blue-50 transition-colors"
              >
                <Mail size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="p-4 bg-white text-blue-600 rounded-2xl hover:bg-blue-50 transition-colors"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="p-4 bg-white text-blue-600 rounded-2xl hover:bg-blue-50 transition-colors"
              >
                <Linkedin size={24} />
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-bold text-white tracking-tighter">
          EO<span className="text-blue-500">.</span>
        </div>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Eugene Otieno. All rights reserved.
        </p>
        <div className="flex gap-6 text-gray-500">
          <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-black font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <GlitterBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
