"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  animate,
  useInView,
  useReducedMotion,
} from "motion/react";
import { MessageCircleMore, Mail, Github } from "lucide-react";
import { interpolate } from "flubber";
import Image from "next/image";
import { CONTACTS } from "@/data/constants";

export default function ContactSection() {
  const [active, setActive] = useState(0);
  const [path, setPath] = useState(CONTACTS[0].path);
  const [color, setColor] = useState(CONTACTS[0].color);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();

  const paths = useMemo(() => CONTACTS.map((c) => c.path), []);
  const colors = useMemo(() => CONTACTS.map((c) => c.color), []);

  // Morph antar shape
  useEffect(() => {
    if (!isInView) return;

    const nextIndex = (active + 1) % paths.length;

    const interpolator = interpolate(paths[active], paths[nextIndex], {
      maxSegmentLength: 0.1,
    });

    let progress = 0;

    const controls = animate(0, 1, {
      duration: 0.8,
      ease: "easeInOut",
      onUpdate: (t) => {
        progress = t;
        setPath(interpolator(t));
      },
    });

    // update warna
    setColor(colors[nextIndex]);

    return () => controls.stop();
  }, [active, isInView]);

  // auto loop
  useEffect(() => {
    if (!isInView) return;

    const id = setInterval(() => {
      setActive((p) => (p + 1) % paths.length);
    }, 5000);

    return () => clearInterval(id);
  }, [isInView]);

  return (
    <section ref={ref} className="py-24 border-b-4 border-gray-500">
      <motion.div
        className="container mx-auto flex flex-row items-center gap-21 justify-center"
        initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {/* Foto */}
        <motion.div
          className="w-1/2 h-150 relative rounded-full overflow-hidden shadow-lg hidden md:block"
          animate={
            isInView
              ? { y: [0, -8, 0], rotate: [0, 1, 0] }
              : undefined
          }
          transition={{ duration: 4, ease: "easeInOut" }}
        >
          <Image src="/m3.png" alt="Foto" fill style={{ objectFit: "cover" }} />
        </motion.div>

        {/* Konten */}
        <div className="flex flex-col items-start space-y-8">
          <div className="px-4">
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
            >
              Contact
            </motion.h2>
            <p className="text-gray-600 max-w-lg">
              Hubungi saya untuk kolaborasi atau diskusi.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 justify-center w-full">
            {/* SVG Morph */}
            <svg viewBox="0 0 24 24" width="150" height="150">
              <motion.path
                d={path}
                fill={color}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: [1, 1.05, 1], opacity: 1 }}
                transition={{ duration: 0.8 }}
              />
            </svg>

            {/* Buttons */}
            <div className="space-y-4">
              {CONTACTS.map((c, i) => (
                <motion.button
                  key={c.key}
                  className={`w-64 flex items-center gap-4 px-4 py-3 border ${
                    i === active
                      ? "border-gray-500 shadow-[6px_6px_0_#000]"
                      : "border-gray-200"
                  }`}
                >
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
                    {c.key === "wa" ? (
                      <MessageCircleMore className="w-5 h-5 text-[#25D366]" />
                    ) : c.key === "email" ? (
                      <Mail className="w-5 h-5 text-[#EA4335]" />
                    ) : (
                      <Github className="w-5 h-5 text-[#181717]" />
                    )}
                  </span>
                  <div>
                    <p className="font-semibold">{c.title}</p>
                    <p className="text-sm opacity-80">{c.subtitle}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}