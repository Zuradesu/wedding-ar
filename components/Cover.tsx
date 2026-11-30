"use client";
import { motion, type MotionStyle } from "framer-motion";
import { wedding } from "@/data/wedding";
import { Btn, DrawPath, Floating, Rise, StaggerText } from "./motion";
import { CoupleArt } from "./CoupleArt";

const HEART = "M12 21C5 15.5 2 11.5 3 7.5C4 3.5 9.5 3 12 7.5C14.5 2.5 21 4 21 8.5C21 12.5 17 16.5 12 21Z";
const DIAMOND = "M12 3l7 9-7 9-7-9z";

function Doodle({ d, style, delay }: { d: string; style: MotionStyle; delay: number }) {
  return (
    <Floating className="doodle" style={style} delay={delay} duration={5 + delay}>
      <svg viewBox="0 0 24 24" width="28" aria-hidden="true"><DrawPath d={d} delay={1.6 + delay} duration={1} /></svg>
    </Floating>
  );
}

export function Cover({ onOpen, guest }: { onOpen: () => void; guest: string }) {
  return (
    <motion.div id="cover" exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.7, 0, 0.2, 1] } }}>
      <Doodle d={HEART} style={{ top: "9%", left: "9%" }} delay={0} />
      <Doodle d={DIAMOND} style={{ top: "14%", right: "10%" }} delay={0.6} />
      <Doodle d={DIAMOND} style={{ bottom: "12%", left: "12%" }} delay={1.1} />
      <Doodle d={HEART} style={{ bottom: "8%", right: "9%" }} delay={0.3} />
      <h1 className="big" style={{ fontSize: "2.5rem" }}><StaggerText text={wedding.title} delay={0.2} /></h1>
      <motion.div style={{ width: "min(320px, 70vw, 42vh)" }} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <CoupleArt />
      </motion.div>
      <Rise delay={1.5}>
        <p className="names">
          <span style={{ fontSize: "1.25rem" }}>{wedding.groom.name} &amp; {wedding.bride.name}</span>
          <br />{wedding.dateShort}
        </p>
      </Rise>
      <Rise delay={1.65}>
        <p className="guest">Kepada Yth.<br /><b>{guest}</b></p>
      </Rise>
      <Rise delay={1.8}><Btn className="btn" onClick={onOpen}>Open Invitation</Btn></Rise>
    </motion.div>
  );
}