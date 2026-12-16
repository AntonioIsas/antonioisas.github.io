"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experience, type Role } from "@/lib/data";

function RoleDetails({ note, bullets, stack }: Role) {
  return (
    <>
      {note && <p className="mb-3 text-sm text-text-muted italic">{note}</p>}
      <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-text-muted">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {stack && (
        <p className="mt-3 text-xs leading-relaxed text-text-muted">
          <span className="font-medium text-text">Stack:</span>{" "}
          {stack.join(", ")}
        </p>
      )}
    </>
  );
}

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
                {"roles" in job ? (
                  <>
                    <h3 className="mb-5 text-lg font-semibold text-accent">
                      {job.company}
                    </h3>
                    <ol className="space-y-6">
                      {job.roles.map((role) => (
                        <li
                          key={role.role}
                          className="relative pl-6 before:absolute before:top-2.5 before:left-0 before:h-2 before:w-2 before:rounded-full before:bg-accent not-last:after:absolute not-last:after:top-6 not-last:after:-bottom-7 not-last:after:left-[3px] not-last:after:w-0.5 not-last:after:bg-border"
                        >
                          <h4 className="text-lg font-semibold">{role.role}</h4>
                          <p className="mb-3 text-xs text-text-muted">
                            {role.period}
                          </p>
                          <RoleDetails {...role} />
                        </li>
                      ))}
                    </ol>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <p className="mb-3 text-sm text-accent">{job.company}</p>
                    <RoleDetails {...job} />
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
