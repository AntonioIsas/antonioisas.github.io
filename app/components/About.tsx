"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <h2 className="mb-8 text-sm font-medium tracking-widest text-accent uppercase">
            About
          </h2>
          <div className="mx-auto max-w-2xl space-y-6 text-left text-lg leading-relaxed text-text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
