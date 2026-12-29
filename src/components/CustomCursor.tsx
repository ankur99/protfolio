"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.5 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      const shouldEnable = media.matches && !reduced.matches;
      setActive(shouldEnable);
      document.documentElement.classList.toggle(
        "has-custom-cursor",
        shouldEnable
      );
    };

    evaluate();
    media.addEventListener("change", evaluate);
    reduced.addEventListener("change", evaluate);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      media.removeEventListener("change", evaluate);
      reduced.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!active) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) return;

      const labeled = target.closest("[data-cursor]") as HTMLElement | null;
      if (labeled) {
        setLabel(labeled.dataset.cursor ?? "");
        setIsInteractive(true);
        return;
      }

      setLabel("");
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select'
      );
      setIsInteractive(Boolean(interactive));
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const handleEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [active, mouseX, mouseY]);

  if (!active) return null;

  const hasLabel = label.length > 0;

  return (
    <>
      {/* Outer ring / editorial label pill */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[100] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hasLabel ? 72 : isInteractive ? 40 : 28,
          height: hasLabel ? 72 : isInteractive ? 40 : 28,
          opacity: visible ? 1 : 0,
          backgroundColor: hasLabel
            ? "var(--surface-invert)"
            : isInteractive
              ? "color-mix(in oklab, var(--accent) 16%, transparent)"
              : "transparent",
          borderColor: hasLabel
            ? "var(--surface-invert)"
            : isInteractive
              ? "var(--accent)"
              : "var(--ink)",
        }}
        transition={{
          type: "spring",
          stiffness: 340,
          damping: 26,
        }}
      >
        <div
          className="flex h-full w-full items-center justify-center rounded-full border"
          style={{ borderColor: "inherit" }}
        >
          {hasLabel && (
            <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-ink-invert uppercase">
              {label}
            </span>
          )}
        </div>
      </motion.div>

      {/* Center crisp dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[101] h-1.5 w-1.5 rounded-full bg-accent-text"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: isInteractive ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
