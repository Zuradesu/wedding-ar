"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { wedding } from "@/data/wedding";
import { Reveal, StaggerText } from "./motion";

export function Save() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);
  return (
    <section className="save">
      <h2 className="big"><StaggerText text="Save the Date!" stack inView /></h2>
      <div ref={ref} style={{ margin: "14px -24px 0" }}>
        <motion.img
          src="/images/string.png"
          alt=""
          aria-hidden="true"
          style={{ y, width: "100%", height: "auto" }}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </div>
      <Reveal><h2 style={{ fontSize: "1.8rem", marginTop: 22 }}>{wedding.groom.name} &amp; {wedding.bride.name}</h2></Reveal>
      <Reveal className="verse" delay={0.1}>
        <p>{wedding.verse.text}</p>
        <small>{wedding.verse.source}</small>
      </Reveal>
    </section>
  );
}
