"use client";

import { useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";

const HELLO_WORDS = [
  "Hello",
  "నమస్కారం",
  "ನಮಸ್ಕಾರ",
  "नमस्ते",
  "வணக்கம்",
  "নমস্কার",
  "こんにちは",
  "Bonjour",
  "Hola",
  "Ciao",
  "Olá",
  "안녕하세요",
  "你好",
  "Hallo",
];

const emptySubscribe = () => () => {};

export function HelloPreloader() {
  const pathname = usePathname();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return !sessionStorage.getItem("portfolio_hello_seen");
    } catch {
      return false;
    }
  });
  const [index, setIndex] = useState(0);

  const dismiss = useCallback(() => {
    setShow(false);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  }, []);

  useEffect(() => {
    if (!show || pathname !== "/") {
      return;
    }

    try {
      sessionStorage.setItem("portfolio_hello_seen", "true");
      document.body.style.overflow = "hidden";
    } catch {}

    // Fast, energetic 140ms per language (cycles all languages in ~1.9s)
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev < HELLO_WORDS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            dismiss();
          }, 150);
          return prev;
        }
      });
    }, 140);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearInterval(interval);
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [pathname, dismiss, show]);

  if (!isClient || !show || pathname !== "/") return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#080c0a] text-[#e6f7ef]"
          initial={{ opacity: 1, y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Centered Large Multilingual Typography */}
          <div className="relative flex items-center justify-center h-28 px-4 overflow-hidden">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={HELLO_WORDS[index]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.06, ease: "easeOut" }}
                className="flex items-center gap-3 font-mono"
              >
                <span className="text-5xl sm:text-7xl font-bold tracking-tight select-none">
                  {HELLO_WORDS[index]}
                </span>
                <span className="inline-block w-3 h-3 rounded-full bg-[#49f3a3] animate-pulse" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Discreet Skip Button */}
          <button
            onClick={dismiss}
            className="absolute bottom-10 text-[11px] font-mono tracking-widest text-[#8fa89b] hover:text-[#e6f7ef] uppercase transition-colors px-3 py-1 rounded border border-[#1a2920] cursor-pointer"
          >
            Skip [Esc]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
