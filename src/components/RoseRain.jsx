import { motion } from "framer-motion";

const roses = Array.from({ length: 14 });

export default function GardenBloom() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Ground glow */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-emerald-900/60 to-transparent" />

      {roses.map((_, i) => {
        const x = (i / roses.length) * 100;

        const depth = i % 3 === 0 ? "foreground" : i % 2 === 0 ? "mid" : "back";

        const size =
          depth === "foreground"
            ? "text-6xl"
            : depth === "mid"
              ? "text-5xl"
              : "text-4xl";

        const blur = depth === "back" ? "blur-sm opacity-70" : "opacity-100";

        const delay = i * 0.15;

        return (
          <motion.div
            key={i}
            className={`absolute ${size} ${blur}`}
            style={{
              left: `${x}%`,
              bottom: "-8%",
              filter:
                depth === "foreground"
                  ? "drop-shadow(0 0 18px rgba(255,105,180,0.8))"
                  : "none",
            }}
            initial={{
              scaleY: 0,
              scale: 0.6,
              opacity: 0,
            }}
            animate={{
              scaleY: 1,
              scale: 1,
              opacity: 1,
              y: "-45vh",
              rotate: [-1, 1, -1],
            }}
            transition={{
              duration: 3,
              delay,
              ease: "easeOut",
            }}
          >
            🌹
          </motion.div>
        );
      })}

      {/* Floating sparkles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute text-xl"
          initial={{
            opacity: 0,
            y: "100%",
            x: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            y: "-20%",
          }}
          transition={{
            duration: 4,
            delay: Math.random() * 2,
            repeat: Infinity,
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  );
}
