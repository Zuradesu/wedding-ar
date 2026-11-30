"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { wedding } from "@/data/wedding";
import { DrawPath, Reveal } from "./motion";

type Person = typeof wedding.groom;

const OUTLINE_A = "M82 8C124 6 155 44 153 106C151 166 122 205 79 204C34 203 7 164 7 104C7 44 40 10 82 8Z";
const OUTLINE_B = "M78 12C118 8 148 42 150 100C152 160 120 200 82 200C40 200 12 160 11 106C10 50 42 14 78 12Z";
const BOW = "M80 10C66-4 46 2 54 14C60 20 76 14 80 10C94-4 114 2 106 14C100 20 84 14 80 10M80 10C74 22 70 30 66 40M80 10C88 22 94 28 100 36";

function Portrait({ p, tone }: { p: Person; tone: string }) {
  return (
    <div className="oval">
      <motion.div className="oval-photo" initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
        {p.photo ? (
          <img src={p.photo} alt={p.fullname} />
        ) : (
          <svg viewBox="0 0 100 130" aria-hidden="true">
            <circle cx="50" cy="45" r="18" fill={tone} />
            <path d="M14 130c0-36 16-52 36-52s36 16 36 52z" fill={tone} />
          </svg>
        )}
      </motion.div>
      <svg className="oval-line" viewBox="0 0 160 210" aria-hidden="true">
        <DrawPath d={OUTLINE_A} delay={0.3} duration={1.6} />
        <DrawPath d={OUTLINE_B} delay={0.6} duration={1.6} />
        <DrawPath d={BOW} delay={1.4} duration={1} />
      </svg>
    </div>
  );
}

function Pair({ p, relation, tone, reverse }: { p: Person; relation: string; tone: string; reverse?: boolean }) {
  return (
    <Reveal className={reverse ? "pair r" : "pair"} x={reverse ? 40 : -40} y={0}>
      <Portrait p={p} tone={tone} />
      <div className="txt">
        <h3>{p.fullname}</h3>
        <p>{relation}<br />{p.father}<br />dan {p.mother}</p>
      </div>
    </Reveal>
  );
}

export function Couple() {
  const { groom, bride } = wedding;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end 70%", "end 10%"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <motion.section ref={ref} style={reduce ? undefined : { x, opacity }}>
      <Reveal><div className="arab" aria-label="Bismillahirrahmanirrahim">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div></Reveal>
      <Reveal delay={0.1}><p>Assalamu’alaikum Warahmatullahi Wabarakatuh</p></Reveal><br />
      <Reveal delay={0.15}><p>{wedding.invitation}</p></Reveal>
      <Reveal><h2 style={{ fontSize: "1.7rem", marginTop: 36 }}>Bride &amp; Groom</h2></Reveal>
      <Pair p={groom} relation="Putra dari" tone="#d8d4d2" />
      <Reveal><div className="amp" style={{ marginTop: 22 }}>&amp;</div></Reveal>
      <Pair p={bride} relation="Putri dari" tone="#e4e0de" reverse />
    </motion.section>
  );
}
