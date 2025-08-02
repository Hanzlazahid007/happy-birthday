"use client";

import { useEffect, useState } from "react";
import Fireworks from "@/components/fireworks";
import BirthdayText from "@/components/birthday-text";
import Balloons from "@/components/balloons";

export default function BirthdayPage() {
  const [showText, setShowText] = useState(false);
  const [showBalloons, setShowBalloons] = useState(false);

  useEffect(() => {
    // Show text after fireworks start (3 seconds)
    const textTimer = setTimeout(() => setShowText(true), 1000);

    // Show balloons after text appears (6 seconds)
    const balloonTimer = setTimeout(() => setShowBalloons(true), 6000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(balloonTimer);
    };
  }, []);

  return (
    <main className="relative  w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      <div
        className={`text-center text-5xl text-white ${
          showText ? "hidden" : ""
        } `}
      >
        appXweb
      </div>
      <Fireworks />
      {showText && <BirthdayText />}
      {showBalloons && <Balloons />}
    </main>
  );
}
