"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const greetings = [
    "Hello",       // English
    "Bonjour",     // French
    "Hola",        // Spanish
    "Ciao",        // Italian
    "Namaste",     // Hindi
    "Konnichiwa",  // Japanese
    "안녕하세요",      // Korean
    "Привет",      // Russian
    "你好",         // Chinese
    "مرحباً",        // Arabic
];

export function IntroAnimation() {
    const [index, setIndex] = useState(0);
    const [show, setShow] = useState(true);

    useEffect(() => {
        // Prevent scrolling and ensure the window starts at top
        window.scrollTo(0, 0);
        document.body.style.overflow = "hidden";

        const interval = setInterval(() => {
            setIndex((prev) => {
                if (prev === greetings.length - 1) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setShow(false);
                        document.body.style.overflow = ""; // restore scroll
                    }, 600);
                    return prev;
                }
                return prev + 1;
            });
        }, 200);

        return () => {
            clearInterval(interval);
            document.body.style.overflow = "";
        };
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
                    initial={{ opacity: 1, y: 0 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                >
                    <div className="flex items-center gap-4 text-4xl sm:text-5xl md:text-6xl font-bold font-mono text-foreground">
                        <span className="w-3 h-3 rounded-full bg-primary" />
                        <div className="relative h-[1.2em] w-[250px] overflow-hidden flex items-center">
                            <AnimatePresence mode="popLayout">
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -40 }}
                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                    className="absolute left-0"
                                >
                                    {greetings[index]}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
