"use client";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { DrawPath, Reveal } from "./motion";

export function End() {
  return (
    <>
      <section className="end">
        <motion.img
          className="end-flower"
          src="/images/bungaa.png"
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />

        <div>
          <Reveal><h2>Our big day awaits</h2></Reveal>
          <Reveal delay={0.15}><h2 className="see">See you on {wedding.dateSee}</h2></Reveal>
          <Reveal delay={0.3}><div className="nm">{wedding.groom.name} &amp; {wedding.bride.name}</div></Reveal>
          <motion.svg
            viewBox="0 0 24 24"
            width="30"
            style={{ marginTop: 10, color: "var(--red)" }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <DrawPath d="M12 21C5 15.5 2 11.5 3 7.5C4 3.5 9.5 3 12 7.5C14.5 2.5 21 4 21 8.5C21 12.5 17 16.5 12 21Z" delay={0.6} />
          </motion.svg>
        </div>

        <motion.div className="strip" aria-hidden="true"
          initial={{ x: 90, rotate: 14, opacity: 0 }}
          whileInView={{ x: 6, rotate: 6, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {wedding.strip.map((src) => <img key={src} src={src} alt="" />)}
        </motion.div>
      </section>
      <footer>{wedding.groom.name} &amp; {wedding.bride.name} · {wedding.dateShort}</footer>
    </>
  );
}
