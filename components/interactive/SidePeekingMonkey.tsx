"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { sound } from "@/lib/sound";

interface SidePeekingMonkeyProps {
  position?: "left" | "right";
}

export function SidePeekingMonkey({ position = "left" }: SidePeekingMonkeyProps) {
  const [isWiggling, setIsWiggling] = useState(false);

  const handleClick = () => {
    setIsWiggling(true);
    sound.playComedyMonkeyVoice();
    setTimeout(() => setIsWiggling(false), 700);
  };

  const isLeft = position === "left";
  const imageSrc = isLeft ? "/monkey-peek.png" : "/monkey-peek-right.png";

  return (
    <div
      className={`fixed bottom-6 sm:bottom-12 ${
        isLeft ? "left-0" : "right-0"
      } z-40 pointer-events-none select-none`}
    >
      {/* Interactive Peeking Monkey (Clean, No Text, No Background Glow) */}
      <motion.div
        initial={{ x: isLeft ? -90 : 90, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 110,
          damping: 14,
          delay: 0.25,
        }}
        onClick={handleClick}
        whileHover={{
          x: isLeft ? 12 : -12,
          scale: 1.05,
          transition: { type: "spring", stiffness: 300, damping: 15 },
        }}
        whileTap={{ scale: 0.94 }}
        className="pointer-events-auto cursor-pointer relative"
        title="Say hi to the monkey!"
      >
        <motion.div
          animate={
            isWiggling
              ? {
                  rotate: [0, -14, 18, -12, 8, -4, 0],
                  scale: [1, 1.14, 1.04, 1.08, 1],
                  y: [0, -6, 3, -2, 0],
                }
              : {
                  y: [0, -3, 0],
                  rotate: isLeft ? [0, 2.5, 0] : [0, -2.5, 0],
                }
          }
          transition={
            isWiggling
              ? { duration: 0.65, ease: "easeOut" }
              : { repeat: Infinity, duration: 3.2, ease: "easeInOut" }
          }
          className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44"
        >
          <Image
            src={imageSrc}
            alt="Quirky Cartoon Monkey Peeking"
            fill
            className="object-contain"
            priority
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
