"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <h2 className="mb-4 text-sm font-medium tracking-widest text-accent uppercase">
            Contact
          </h2>
          <p className="mb-2 text-lg text-text-muted">
            Feel free to reach out. I&apos;m always open to new opportunities and
            interesting conversations.
          </p>
          <p className="mb-8 text-sm text-text-muted">{profile.location}</p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm text-text-muted transition-all hover:border-accent hover:text-text"
            >
              <Mail size={16} />
              Email
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm text-text-muted transition-all hover:border-accent hover:text-text"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm text-text-muted transition-all hover:border-accent hover:text-text"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
