/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Shield, 
  Terminal, 
  Cpu, 
  GraduationCap, 
  Award, 
  FileBadge,
  ChevronRight,
  Send,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const projects = [
  {
    title: "AI-Driven Cyber Attack and Defense Simulation",
    description: "Built a virtual cybersecurity lab using Kali Linux, Metasploitable, and Ubuntu. Integrated AI to analyze attack logs and generate adaptive defense strategies.",
    tech: ["Python", "AI/ML", "Kali Linux", "Network Security", "Virtualization"],
    icon: <Shield className="w-6 h-6 text-emerald-400" />
  },
  {
    title: "UCL Draw Simulator",
    description: "Developed a Python algorithm to simulate a 36-team league draw with complex constraints and deadlock prevention logic.",
    tech: ["Python", "Algorithms"],
    icon: <Terminal className="w-6 h-6 text-cyan-400" />
  }
];

const skills = {
  languages: ["Java", "Python"],
  frameworks: ["HTML", "CSS", "Bootstrap"],
  tools: ["MySQL", "Kali Linux", "Wireshark"],
  softSkills: ["Problem Solving", "Adaptability", "Communication", "Team Player"]
};

const certifications = [
  "Master Generative AI – Udemy",
  "Cloud Computing – NPTEL",
  "Cyber Security Essentials Training"
];

const achievements = [
  "4-Star Python Badge on HackerRank",
  "30-Day Python Challenge"
];

const education = [
  {
    degree: "B.Tech Computer Science",
    institution: "Lovely Professional University",
    period: "Present"
  },
  {
    degree: "Intermediate",
    institution: "Sri Chaitanya Junior College",
    period: "Completed"
  },
  {
    degree: "School",
    institution: "Sreenidhi Concept School",
    period: "Completed"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 selection:bg-emerald-500/30 selection:text-emerald-400">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold tracking-tighter"
            >
              VNP<span className="text-emerald-400">.</span>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-zinc-400 hover:text-white"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-white/5 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-lg font-medium text-zinc-400 hover:text-emerald-400"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-sm font-semibold tracking-widest text-emerald-400 uppercase mb-4">
              Welcome to my portfolio
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              I'm <span className="text-gradient">Vutla Nanda Prasad</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Computer Science Student | Cybersecurity Enthusiast | Python Developer
            </p>
            <p className="text-zinc-500 max-w-xl mx-auto mb-12">
              Passionate about cybersecurity, AI-driven security systems, and algorithmic problem solving.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <a 
                href="#projects" 
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold rounded-full transition-all hover:scale-105 active:scale-95"
              >
                View Projects
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-full transition-all"
              >
                Contact Me
              </a>
            </div>

            <div className="flex justify-center space-x-6">
              {[
                { icon: <Github />, href: "https://github.com", label: "GitHub" },
                { icon: <Linkedin />, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: <Mail />, href: "mailto:gudlashashank333@gmail.com", label: "Email" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  className="p-3 glass rounded-full text-zinc-400 hover:text-emerald-400 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">About Me</h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed text-lg">
                <p>
                  I am a Computer Science and Engineering student with a deep-rooted passion for the ever-evolving world of technology. My primary focus lies in the intersection of Cybersecurity and Artificial Intelligence, where I explore how AI can be leveraged to build more resilient and adaptive security infrastructures.
                </p>
                <p>
                  With a strong foundation in Python development and Network Security, I enjoy tackling complex algorithmic challenges and simulating real-world cyber attack/defense scenarios. I am constantly seeking opportunities to apply my technical skills to solve meaningful problems and contribute to the security of our digital future.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square max-w-md mx-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 rounded-3xl rotate-6" />
              <div className="absolute inset-0 glass rounded-3xl flex items-center justify-center overflow-hidden">
                <Terminal className="w-32 h-32 text-emerald-500/50" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Technical Expertise</h2>
            <p className="text-zinc-400">The tools and technologies I use to bring ideas to life.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Languages", items: skills.languages, icon: <Code2 className="text-emerald-400" /> },
              { title: "Frameworks", items: skills.frameworks, icon: <Cpu className="text-cyan-400" /> },
              { title: "Tools/Platforms", items: skills.tools, icon: <Terminal className="text-purple-400" /> },
              { title: "Soft Skills", items: skills.softSkills, icon: <Award className="text-amber-400" /> }
            ].map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  {category.icon}
                  <h3 className="font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map(item => (
                    <span key={item} className="px-3 py-1 bg-white/5 rounded-full text-xs text-zinc-300 border border-white/5">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
              <p className="text-zinc-400">A selection of my recent work and experiments.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group glass rounded-3xl overflow-hidden hover:border-emerald-500/30 transition-all"
              >
                <div className="p-8">
                  <div className="mb-6">{project.icon}</div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 mb-8 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map(t => (
                      <span key={t} className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-emerald-400 transition-colors">
                    View Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Achievements */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Certifications */}
            <div>
              <div className="flex items-center gap-3 mb-10">
                <FileBadge className="w-6 h-6 text-emerald-400" />
                <h2 className="text-2xl font-bold">Certifications</h2>
              </div>
              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="glass p-4 rounded-xl flex items-center gap-4"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-zinc-300">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <div className="flex items-center gap-3 mb-10">
                <Award className="w-6 h-6 text-cyan-400" />
                <h2 className="text-2xl font-bold">Achievements</h2>
              </div>
              <div className="space-y-4">
                {achievements.map((ach, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="glass p-4 rounded-xl flex items-center gap-4"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span className="text-zinc-300">{ach}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Education</h2>
            <p className="text-zinc-400">My academic journey and qualifications.</p>
          </div>

          <div className="max-w-3xl mx-auto">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 pb-12 last:pb-0 border-l border-white/10"
              >
                <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                <div className="glass p-6 rounded-2xl">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 block">
                    {edu.period}
                  </span>
                  <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                  <p className="text-zinc-400 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" /> {edu.institution}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-6">Let's <span className="text-gradient">Connect</span></h2>
              <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>

              <div className="space-y-6 mb-12">
                <a href="mailto:gudlashashank333@gmail.com" className="flex items-center gap-4 text-zinc-300 hover:text-emerald-400 transition-colors">
                  <div className="p-3 glass rounded-xl"><Mail className="w-6 h-6" /></div>
                  <span>gudlashashank333@gmail.com</span>
                </a>
                <a href="https://linkedin.com" className="flex items-center gap-4 text-zinc-300 hover:text-emerald-400 transition-colors">
                  <div className="p-3 glass rounded-xl"><Linkedin className="w-6 h-6" /></div>
                  <span>LinkedIn Profile</span>
                </a>
                <a href="https://github.com" className="flex items-center gap-4 text-zinc-300 hover:text-emerald-400 transition-colors">
                  <div className="p-3 glass rounded-xl"><Github className="w-6 h-6" /></div>
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500/50 transition-colors"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Email</label>
                    <input 
                      type="email" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500/50 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Subject</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    placeholder="Project Inquiry"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                    placeholder="Your message here..."
                  />
                </div>
                <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                  Send Message <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Vutla Nanda Prasad. Built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
