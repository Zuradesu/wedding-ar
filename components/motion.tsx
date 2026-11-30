
"use client";

import {
  motion,
  type MotionStyle,
  type HTMLMotionProps,
} from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  style,
  x = 0,
  y = 18,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: MotionStyle;
  x?: number;
  y?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Rise({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerText({
  text,
  stack,
  delay = 0,
  inView,
}: {
  text: string;
  stack?: boolean;
  delay?: number;
  inView?: boolean;
}) {
  const trigger = inView
    ? { whileInView: { y: 0 }, viewport: { once: true } }
    : { animate: { y: 0 } };

  return (
    <span aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          aria-hidden
          style={{
            display: stack ? "block" : "inline-block",
            overflow: "hidden",
            verticalAlign: "bottom",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%" }}
            {...trigger}
            transition={{
              delay: delay + i * 0.12,
              duration: 0.7,
              ease,
            }}
          >
            {w}
            {!stack && "\u00a0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function DrawPath({
  d,
  delay = 0,
  duration = 1.4,
  style,
}: {
  d: string;
  delay?: number;
  duration?: number;
  style?: MotionStyle;
}) {
  return (
    <motion.path
      className="line"
      d={d}
      style={style}
      initial={{ pathLength: 0, opacity: 0 } as any}
      whileInView={{ pathLength: 1, opacity: 1 } as any}
      viewport={{ once: true }}
      transition={{
        duration,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export function Floating({
  children,
  className,
  style,
  delay = 0,
  duration = 6,
}: {
  children: React.ReactNode;
  className?: string;
  style?: MotionStyle;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      aria-hidden
      className={className}
      style={style}
      animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

export function Btn(props: HTMLMotionProps<"button">) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    />
  );
}

export function BtnLink(props: HTMLMotionProps<"a">) {
  return (
    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    />
  );
}
