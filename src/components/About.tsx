"use client";

import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";

const skills = [
  { category: "Languages", items: ["TypeScript", "Python", "Java", "C++"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Redis"] },
  { category: "Tools", items: ["Git", "Docker", "Linux", "Figma"] },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-3">
            Who I am
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">About</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-muted-foreground leading-relaxed"
          >
            <p className="text-foreground text-lg font-medium">
              I&apos;m a passionate developer who loves turning ideas into real products.
            </p>
            <p>
              I&apos;ve been coding for several years, working across the full stack — from
              designing APIs and databases to crafting polished user interfaces. I care deeply
              about code quality, performance, and developer experience.
            </p>
            <p>
              When I&apos;m not coding, I enjoy contributing to open source, reading about
              systems design, and exploring new technologies. I&apos;m always looking for
              interesting problems to solve.
            </p>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {skills.map((group, i) => (
              <div key={group.category}>
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-mono text-xs text-primary tracking-widest uppercase">
                    {group.category}
                  </span>
                  <Separator className="flex-1 bg-border" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-sm font-mono"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
