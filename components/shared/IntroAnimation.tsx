"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/lib/constants";

export function IntroAnimation() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";

    const timeout = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 2600);

    return () => {
      clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, []);

  const bootLines = [
    { text: "boot --terminal", isCommand: true },
    { text: "mounting workspace...", isCommand: false },
    { text: "ready: venkatnithin.space", isCommand: false },
  ];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          initial={{ opacity: 1, y: 0 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="w-[90%] max-w-xl rounded-lg border border-border bg-card shadow-xl"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="ml-2 text-xs text-muted-foreground font-mono">boot</span>
            </div>
            <motion.ul
              className="px-4 py-5 space-y-2 text-sm sm:text-base font-mono text-foreground"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.18 },
                },
              }}
            >
              {bootLines.map((line) => (
                <motion.li
                  key={line.text}
                  variants={{
                    hidden: { opacity: 0, y: 6 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  {line.isCommand && <span className="text-primary mr-1.5">$</span>}
                  {line.text}
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, y: 6 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <span className="text-primary mr-1.5">$</span>
                <span className="typing-cursor" />
              </motion.li>
            </motion.ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
