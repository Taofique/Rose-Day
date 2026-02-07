import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Stars from "./components/Stars";
import RoseRain from "./components/RoseRain";
import Fireworks from "./components/Fireworks";

// Detect mobile safely
const isMobile = () => window.innerWidth < 640;

// Generate safe dodge positions
const getSafePositions = () => {
  if (isMobile()) {
    // MOBILE: stay inside screen, but hard to tap
    return [
      { x: "-22vw", y: "-18vh" },
      { x: "22vw", y: "-18vh" },
      { x: "-22vw", y: "18vh" },
      { x: "22vw", y: "18vh" },
    ];
  }

  // DESKTOP / TABLET
  return [
    { x: "-40vw", y: "-35vh" },
    { x: "40vw", y: "-35vh" },
    { x: "-40vw", y: "35vh" },
    { x: "40vw", y: "35vh" },
  ];
};

export default function App() {
  const [yes, setYes] = useState(false);
  const [hasDodged, setHasDodged] = useState(false);
  const [index, setIndex] = useState(0);

  const positions = useMemo(() => getSafePositions(), []);

  const dodgeNo = () => {
    setHasDodged(true);
    setIndex((prev) => (prev + 1) % positions.length);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 text-white relative overflow-hidden">
      <Stars />

      {yes && (
        <>
          <RoseRain />
          <Fireworks />
        </>
      )}

      <section className="text-center space-y-6 relative z-10">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Happy Rose Day My Love. Sayra Will You Accept My Rose ? 💖
        </motion.h1>

        {yes && (
          <motion.p
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-3xl"
          >
            Taofique Love&apos;s you a lot my Baby Girl Ummmaahhh 💕✨
          </motion.p>
        )}

        <div className="flex justify-center gap-6 mt-8 relative">
          {/* YES BUTTON */}
          <button
            onClick={() => setYes(true)}
            className="px-7 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-xl active:scale-95 transition"
          >
            YES 💘
          </button>

          {/* NO BUTTON */}
          <AnimatePresence>
            {!yes && (
              <motion.button
                onPointerEnter={dodgeNo}
                onTouchStart={dodgeNo}
                onClick={() => alert("You can’t say no 🥺😭")}
                animate={hasDodged ? positions[index] : { x: 0, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 160,
                  damping: 16,
                }}
                className={`
                  px-7 py-3 rounded-full bg-neutral-700 shadow-xl
                  ${hasDodged ? "absolute" : "relative"}
                  max-w-[80vw]
                `}
              >
                NO 💔
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
