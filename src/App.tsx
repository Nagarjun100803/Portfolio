/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Github, Linkedin, Mail, Dot, ExternalLink, ChevronRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { portfolioData } from './data/portfolio';

const Section = ({ id, title, children }: { id: string; title?: string; children: ReactNode }) => (
  <section id={id} className="section-container">
    {title && (
      <h2 className="text-xl mb-10 text-ink/80 tracking-tight font-medium uppercase letter-spacing-wider opacity-70">
        {title}
      </h2>
    )}
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  </section>
);

export default function App() {
  const { name, title, tagline, links, about, skills, experience, projects, education, certifications } = portfolioData;

  return (
    <div className="min-h-screen selection:bg-accent/10">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md border-b border-line/50">
        <div className="max-w-[900px] mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          <span className="font-semibold tracking-tight text-ink">{name}</span>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="section-container pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-ink tracking-tight leading-[1.1]">
              {name}
            </h1>
            <p className="text-xl md:text-2xl text-muted mb-8 font-medium leading-relaxed">
              {title}
            </p>
            <p className="text-editorial mb-12">
              {tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Github size={18} /> GitHub
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Linkedin size={18} /> LinkedIn
              </a>
              <a href={links.email} className="btn-outline">
                <Mail size={18} /> Email
              </a>
              <a href={links.phone} className="btn-outline">
                <Phone size={18} /> Call
              </a>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <Section id="about" title="About">
          <div className="max-w-3xl">
            {about.split('\n\n').map((para, i) => (
              <p key={i} className="text-lg text-muted leading-[1.8] mb-6 last:mb-0">
                {para}
              </p>
            ))}
          </div>
        </Section>

        {/* Skills Section */}
        <Section id="skills" title="Skills">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {skills.map((skillGroup, i) => (
              <div key={i} className="space-y-5">
                <h3 className="text-[12px] font-bold text-muted/50 uppercase tracking-[0.15em]">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, j) => (
                    <span 
                      key={j} 
                      className="px-3.5 py-1.5 border border-line/60 rounded-lg text-[14px] font-medium text-muted hover:bg-ink hover:text-bg hover:border-ink transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Experience Section */}
        <Section id="experience" title="Experience">
          <div className="space-y-16">
            {experience.map((exp, i) => (
              <div key={i} className="group">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-ink mb-1">{exp.role}</h3>
                    <p className="text-muted font-medium text-lg">{exp.company}</p>
                  </div>
                  <span className="text-[14px] text-muted/70 font-medium mt-1 md:mt-0">{exp.period}</span>
                </div>
                <ul className="space-y-4 max-w-3xl">
                  {exp.highlights.map((highlight, j) => (
                    <li key={j} className="text-muted leading-[1.7] flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-line mt-2.5 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Projects Section */}
        <Section id="projects" title="Projects">
          <div className="grid grid-cols-1 gap-10">
            {projects.map((project, i) => (
              <div key={i} className="card-minimal group">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-ink mb-2 group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    {project.status && (
                      <span className="text-[12px] font-semibold px-2.5 py-1 bg-accent/5 text-accent/80 rounded-lg inline-block">
                        {project.status}
                      </span>
                    )}
                  </div>
                  {project.tech && (
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      {project.tech.map((t, j) => (
                        <span key={j} className="text-[11px] font-bold uppercase tracking-wider px-2 py-1 border border-line/60 rounded-md bg-bg text-muted/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <p className="text-lg text-muted mb-6 leading-[1.7]">
                  {project.description}
                </p>
                {project.highlights && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                    {project.highlights.map((h, j) => (
                      <div key={j} className="text-[15px] text-muted/80 flex items-center gap-2.5">
                        {/* <div className="w-1 h-1 rounded-full bg-line" /> */}
                        <Dot />
                        {h}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Education Section */}
        <Section id="education" title="Education">
          <div className="space-y-12 max-w-3xl">
            {education.map((edu, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-ink mb-1">{edu.degree}</h3>
                  {edu.institution && (
                    <p className="text-muted text-[16px] leading-relaxed">
                      {edu.institution}
                      {edu.details && <span className="mx-2 text-line">|</span>}
                      {edu.details && <span className="text-muted/80">{edu.details}</span>}
                    </p>
                  )}
                </div>
                {edu.period && <span className="text-[14px] text-muted/70 font-medium">{edu.period}</span>}
              </div>
            ))}
          </div>
        </Section>

        {/* Certifications Section */}
        <Section id="certifications" title="Certifications">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, i) => (
              <a 
                key={i} 
                href={cert.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-6 border border-line/60 rounded-xl bg-white/30 flex items-center gap-4 group hover:bg-white/50 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/5 flex items-center justify-center text-accent/60 group-hover:text-accent transition-colors">
                  <ExternalLink size={18} />
                </div>
                <span className="text-[15px] font-medium text-muted/90">{cert.title}</span>
              </a>
            ))}
          </div>
        </Section>
      </main>

      {/* Footer */}
      <footer id="contact" className="mt-32 py-32 bg-white/20 border-t border-line/30">
        <div className="section-container text-center">
          <h2 className="text-4xl font-bold mb-8 text-ink tracking-tight">Let's connect</h2>
          <p className="text-lg text-muted mb-12 max-w-lg mx-auto leading-[1.8]">
            I'm always open to discussing backend architecture, agentic AI, or new opportunities.
          </p>
          <div className="flex justify-center gap-10">
            <a href={links.email} className="group flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl border border-line flex items-center justify-center group-hover:bg-ink group-hover:text-bg transition-all duration-300">
                <Mail size={22} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted/60 group-hover:text-ink transition-colors">Email</span>
            </a>
            <a href={links.phone} className="group flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl border border-line flex items-center justify-center group-hover:bg-ink group-hover:text-bg transition-all duration-300">
                <Phone size={22} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted/60 group-hover:text-ink transition-colors">Call</span>
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl border border-line flex items-center justify-center group-hover:bg-ink group-hover:text-bg transition-all duration-300">
                <Linkedin size={22} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted/60 group-hover:text-ink transition-colors">LinkedIn</span>
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl border border-line flex items-center justify-center group-hover:bg-ink group-hover:text-bg transition-all duration-300">
                <Github size={22} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted/60 group-hover:text-ink transition-colors">GitHub</span>
            </a>
          </div>
          <div className="mt-32 pt-10 border-t border-line/20 text-[11px] text-muted/40 uppercase tracking-[0.3em] font-medium">
            © {new Date().getFullYear()} {name} • Built with precision
          </div>
        </div>
      </footer>
    </div>
  );
}

