"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BirthdayText() {
  const text = "Happy Birthday to You!";
  const [visibleLetters, setVisibleLetters] = useState(0);

  useEffect(() => {
    // Animate letters appearing one by one
    const interval = setInterval(() => {
      setVisibleLetters((prev) => {
        if (prev < text.length) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-10 flex justify-center">
      <div className="flex flex-wrap justify-center">
        {text.split("").map((letter, index) => (
          <motion.div
            key={index}
            className={`text-6xl md:text-8xl font-bold ${
              letter === " " ? "mr-4" : ""
            }`}
            initial={{ opacity: 0, y: 100 }}
            animate={
              index < visibleLetters
                ? {
                    opacity: 1,
                    y: 0,
                    color: [
                      "#FF0000",
                      "#00FF00",
                      "#0000FF",
                      "#FFFF00",
                      "#FF00FF",
                    ],
                  }
                : { opacity: 0, y: 100 }
            }
            transition={{
              duration: 0.5,
              color: {
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              },
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
