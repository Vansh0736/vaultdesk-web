/**
 * Motion primitives shared across pages.
 *  - Reveal:     fades + lifts content into view on scroll.
 *  - MaskText:   "reveal & mask" headline — each line slides up from behind a clip mask.
 *  - ClipReveal: an image/panel that un-masks with an expanding clip-path.
 *  - Parallax:   moves its children at a different speed than the scroll.
 * All of them respect "prefers-reduced-motion" via framer-motion's useReducedMotion.
 */
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function MaskText({ lines, className = "", as: Tag = "h2" }: { lines: string[]; className?: string; as?: "h1" | "h2" | "h3" }) {
  const reduce = useReducedMotion();
  return (
    <Tag className={className}>
      {/* The visibility trigger sits on the wrapper: the hidden lines are clipped, so they can't trigger it themselves */}
      <motion.span className="block" initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true }}>
        {lines.map((line, i) => (
          // overflow-hidden = the mask; the inner span slides up from beneath it
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.76, 0, 0.24, 1] }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

export function ClipReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: "inset(18% 18% 18% 18% round 40px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Parallax({ children, speed = 0.2, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}px`, `${-speed * 100}px`]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
