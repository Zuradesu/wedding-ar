"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { wedding } from "@/data/wedding";
import { BtnLink, DrawPath, Reveal, StaggerText } from "./motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"];
const MONTHS_EN = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const MONTHS_ID = ["januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september", "oktober", "november", "desember"];

function dayName(month: string, date: number) {
  const m = month.toLowerCase();
  const idx = Math.max(MONTHS_EN.indexOf(m), MONTHS_ID.indexOf(m));
  const year = wedding.year;
  return DAYS[new Date(year, idx, date).getDay()];
}

export function Schedule() {
  const { month, calendar, hotIndex, dateLong, venue, events, mapsUrl } = wedding;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 25%"] });
  const x = useTransform(scrollYProgress, [0, 1], ["60%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  return (
    <motion.section ref={ref} style={reduce ? undefined : { x, opacity }}>
      <div className="sched-top">
        <motion.img
          className="sched-hands"
          src="/images/tangan.png"
          alt=""
          aria-hidden="true"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <h2 className="big"><StaggerText text="Save the Date!" stack inView /></h2>
      </div>

      <div className="cal-wrap">
        <div className="cal" role="img" aria-label={`${month} ${calendar.join(", ")}`}>
          <div className="row">
            {calendar.map((d, i) => (
              <motion.div key={d} className={i === hotIndex ? "cell hot" : "cell"} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.7 }}>
                <small>{dayName(month, d)}</small>
                <b>
                  {d}
                  {i === hotIndex && (
                    <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
                      <DrawPath d="M50 6C78 4 96 26 94 52C92 78 70 96 46 94C22 92 4 72 8 46C12 22 30 8 54 10" delay={0.7} duration={1.2} style={{ stroke: "var(--ink)", strokeWidth: 3 }} />
                    </svg>
                  )}
                </b>
              </motion.div>
            ))}
          </div>
          <motion.span className="wd" initial={{ opacity: 0, rotate: -4 }} whileInView={{ opacity: 1, rotate: -12 }} viewport={{ once: true }} transition={{ delay: 1.4, duration: 0.8 }}>Wedding<br />Day!</motion.span>
        </div>
        <motion.div className="disco" aria-hidden="true" initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 1, ease: EASE }}>
          <motion.img src="/images/disco.png" alt="" animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>
      </div>

      <motion.div className="bouquet" aria-hidden="true" initial={{ opacity: 0, scale: 0.6, rotate: -10 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.9, ease: EASE }}>
        <motion.img src="/images/bunga.png" alt="" animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>

      <div className="event">
        {events.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.1}>
            <h3>{e.title}</h3>
            <p>{dateLong}<br />{e.time}</p>
            <strong>{venue.map((v, j) => <span key={j}>{v}{j < venue.length - 1 && <br />}</span>)}</strong>
          </Reveal>
        ))}
        <BtnLink className="btn sm" href={mapsUrl} target="_blank" rel="noopener noreferrer">Lihat Lokasi</BtnLink>
      </div>
    </motion.section>
  );
}
