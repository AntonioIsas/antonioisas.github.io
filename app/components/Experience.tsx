"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <h2 className="mb-12 text-sm font-medium tracking-widest text-accent uppercase">
            Experience
          </h2>

          <div className="space-y-12">
            {experience.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="group relative border-l-2 border-border pl-8 transition-colors hover:border-accent"
              >
                <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-border transition-colors group-hover:bg-accent" />
                <p className="mb-1 text-xs text-text-muted">{job.period}</p>
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="mb-3 text-sm text-accent">{job.company}</p>
                {job.note && (
                  <p className="mb-3 text-sm text-text-muted italic">
                    {job.note}
                  </p>
                )}
                <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-text-muted">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {job.stack && (
                  <p className="mt-3 text-xs leading-relaxed text-text-muted">
                    <span className="font-medium text-text">Stack:</span>{" "}
                    {job.stack.join(", ")}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
