"use client";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { Reveal } from "./motion";

export function Story() {
  return (
    <section>
      <Reveal><h2 style={{ fontSize: "2rem", letterSpacing: ".08em" }}>Love Story</h2></Reveal>
      <div className="story">
        <motion.span className="sline" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }} />
        {wedding.story.map((s, i) => (
          <Reveal key={s.title} x={-16} y={0} delay={i * 0.1}>
            <article><h3>{s.title}</h3><p>{s.text}</p></article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
