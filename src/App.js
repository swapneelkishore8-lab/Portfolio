import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Globe, ExternalLink, Code2, Brain, Server } from "lucide-react";

export default function App() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      {/* Navbar */}
      <header className="sticky top-0 z-20 backdrop-blur bg-neutral-950/80 border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide text-cyan-400">Swapneel Kishore</h1>
          <nav className="space-x-6 hidden md:block">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
          variants={fadeUp}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <p className="uppercase tracking-widest text-cyan-400 text-sm mb-3">AI • Full-Stack • Cloud</p>
            <h2 className="text-5xl font-bold leading-tight mb-6">Tech-Pro Web & AI Developer</h2>
            <p className="text-gray-400 mb-8">
              I build production-grade AI-powered and full-stack web applications using
              Flask, REST APIs, and modern tooling. Focused on performance,
              clean code, and real-world problem solving.
            </p>
            <div className="flex space-x-4">
              <a href="https://github.com/swapneelkishore8-lab" target="_blank" rel="noopener noreferrer" className="p-3 rounded-2xl bg-neutral-900 border border-neutral-700 hover:border-cyan-400 transition">
                <Github />
              </a>
              <a href="https://www.linkedin.com/in/swapneel-kishore-605955362" target="_blank" rel="noopener noreferrer" className="p-3 rounded-2xl bg-neutral-900 border border-neutral-700 hover:border-cyan-400 transition">
                <Linkedin />
              </a>
              <a href="mailto:swapneelkishore8@gmail.com" className="p-3 rounded-2xl bg-neutral-900 border border-neutral-700 hover:border-cyan-400 transition">
                <Mail />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="py-20 border-t border-neutral-800 bg-neutral-950">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h3 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-3xl font-bold mb-6">
            About Me
          </motion.h3>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-gray-400 leading-relaxed max-w-4xl">
            B.Tech CSE student building intelligent web systems with LLM integrations, REST APIs, and
            modern deployment pipelines. Passionate about AI-driven user experiences,
            scalable architectures, and learning by shipping real products.
          </motion.p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-10">Technical Skills</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-cyan-400 transition">
              <Code2 className="mb-3 text-cyan-400" />
              <h4 className="font-semibold mb-2">Languages</h4>
              <p className="text-gray-400">Python, JavaScript, HTML, CSS</p>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-cyan-400 transition">
              <Server className="mb-3 text-cyan-400" />
              <h4 className="font-semibold mb-2">Frameworks & Web</h4>
              <p className="text-gray-400">Flask, Bootstrap, REST APIs, Full-Stack Dev</p>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-cyan-400 transition">
              <Brain className="mb-3 text-cyan-400" />
              <h4 className="font-semibold mb-2">AI & Tools</h4>
              <p className="text-gray-400">LLM APIs (Gemini & Groq), Git, GitHub, Render</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 border-t border-neutral-800 bg-neutral-950">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-10">Featured Projects</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-cyan-400 transition group">
              <h4 className="font-semibold text-lg mb-2">Swasth Sarthi — AI Health Assistant</h4>
              <p className="text-gray-400 mb-4">
                AI-powered health assistant web app with LLM integration, REST backend and cloud deployment.
              </p>
              <a href="https://swasth-sarthi.onrender.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-cyan-400">
                <Globe className="mr-2" /> Live Demo
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-cyan-400 transition group">
              <h4 className="font-semibold text-lg mb-2">Madhav — AI Chatbot Platform</h4>
              <p className="text-gray-400 mb-4">
                Conversational chatbot leveraging Gemini & Groq APIs with Flask backend and responsive UI.
              </p>
              <a href="https://madhav-me30.onrender.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-cyan-400">
                <ExternalLink className="mr-2" /> Live Demo
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6">Let’s Work Together</h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Open to internships in Software Development, Web Engineering and AI. I love collaborating on
            meaningful projects and learning fast.
          </p>
          <div className="flex justify-center space-x-4">
            <a href="mailto:swapneelkishore8@gmail.com" className="p-3 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-cyan-400 transition"><Mail /></a>
            <a href="https://github.com/swapneelkishore8-lab" target="_blank" rel="noopener noreferrer" className="p-3 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-cyan-400 transition"><Github /></a>
            <a href="https://www.linkedin.com/in/swapneel-kishore-605955362" target="_blank" rel="noopener noreferrer" className="p-3 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-cyan-400 transition"><Linkedin /></a>
          </div>
        </div>
      </section>

      <footer className="text-center py-8 text-gray-600 border-t border-neutral-800">© 2026 Swapneel Kishore — Built with React</footer>
    </div>
  );
}