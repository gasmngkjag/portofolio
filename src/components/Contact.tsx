"use client";

import { motion } from "framer-motion";

const links = [
  { label: "GitHub", href: "https://github.com/yourusername", icon: "GH" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername", icon: "LI" },
  { label: "Email", href: "mailto:you@example.com", icon: "@" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-4">
            Let&apos;s work together
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Get In Touch
          </h2>
          <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
            I&apos;m currently open to new opportunities. Whether you have a project in
            mind, a question, or just want to say hi — my inbox is always open.
          </p>

          <a
            href="mailto:you@example.com"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity text-base mb-16"
          >
            Say Hello
          </a>

          <div className="flex justify-center gap-8">
            {links.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ y: -3 }}
                className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center font-mono text-xs font-bold">
                  {link.icon}
                </span>
                <span className="text-xs">{link.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-muted-foreground text-xs mt-24 font-mono"
      >
        Built with Next.js · Tailwind CSS · Framer Motion
      </motion.p>
    </section>
  );
}
