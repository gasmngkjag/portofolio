"use client";

import { motion, type Variants } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const projects = [
  {
    title: "Project Alpha",
    description:
      "A full-stack web application with real-time features, built with Next.js and WebSockets.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Beta",
    description:
      "A CLI tool that automates repetitive dev tasks, saving hours of manual work per week.",
    tags: ["Python", "CLI", "Automation"],
    github: "#",
    live: null,
  },
  {
    title: "Project Gamma",
    description:
      "A mobile-first e-commerce UI with cart management and Stripe payment integration.",
    tags: ["React", "Stripe", "Tailwind CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Delta",
    description:
      "An REST API service powering a multi-tenant SaaS platform with JWT auth and rate limiting.",
    tags: ["Node.js", "Express", "Redis", "Docker"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Epsilon",
    description:
      "A data visualization dashboard with live charts and filterable tables for analytics.",
    tags: ["React", "D3.js", "TypeScript"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Zeta",
    description:
      "A lightweight markdown-based blog engine with SSG, dark mode, and RSS feed.",
    tags: ["Next.js", "MDX", "Vercel"],
    github: "#",
    live: "#",
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-3">
            What I&apos;ve built
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Projects</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <Card className="h-full flex flex-col bg-card border-border hover:border-primary/40 transition-colors duration-300 group">
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="font-mono text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-4 text-sm">
                    <a
                      href={project.github}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      GitHub →
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        Live →
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
