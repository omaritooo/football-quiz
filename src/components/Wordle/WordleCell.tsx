import { useState, useEffect } from "react";
import type { LetterState } from "@/types/wordle";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface WordleCellProps {
  letter: string;
  state: LetterState;
  isRevealing?: boolean;
  revealDelay?: number;
  isCurrentRow?: boolean;
  isInvalidShake?: boolean;
}

const stateStyles: Record<LetterState, string> = {
  correct: "bg-game-correct text-white border-game-correct",
  present: "bg-game-partial text-white border-game-partial",
  absent: "bg-game-cell text-white border-game-cell",
  empty: "bg-transparent border-border border-2",
};

const cellSize = "w-10 h-11 sm:w-12 sm:h-13 text-lg sm:text-xl";

export const WordleCell = ({
  letter,
  state,
  isRevealing = false,
  revealDelay = 0,
  isCurrentRow = false,
  isInvalidShake = false,
}: WordleCellProps) => {
  const [showColor, setShowColor] = useState(false);

  useEffect(() => {
    if (!isRevealing) {
      setShowColor(false);
      return;
    }

    const flipDuration = 800;
    const midpoint = revealDelay * 1000 + flipDuration / 2;

    const timer = setTimeout(() => {
      setShowColor(true);
    }, midpoint);

    return () => clearTimeout(timer);
  }, [isRevealing, revealDelay]);

  if (isCurrentRow && letter && state === "empty") {
    return (
      <motion.div
        key={letter}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className={cn(
          cellSize,
          "flex items-center justify-center font-bold uppercase border-2 rounded",
          "border-foreground bg-transparent",
        )}
      >
        {letter}
      </motion.div>
    );
  }

  if (isRevealing && state !== "empty") {
    return (
      <motion.div
        initial={{ rotateX: 0, scale: 1 }}
        animate={{ rotateX: 180, scale: [1, 1.05, 1] }}
        transition={{
          duration: 0.8,
          delay: revealDelay,
          ease: [0.4, 0, 0.2, 1],
        }}
        className={cn(
          cellSize,
          "flex items-center justify-center font-bold uppercase border rounded",
          showColor ? stateStyles[state] : "bg-transparent border-foreground",
        )}
        style={{ transformStyle: "preserve-3d" }}
      >
        <span style={{ transform: "rotateX(180deg)" }}>{letter}</span>
      </motion.div>
    );
  }

  if (isInvalidShake) {
    return (
      <motion.div
        animate={{ x: [0, -5, 5, -5, 5, 0] }}
        transition={{ duration: 0.4 }}
        className={cn(
          cellSize,
          "flex items-center justify-center font-bold uppercase border rounded transition-colors",
          stateStyles[state],
          letter && state === "empty" && "border-muted-foreground",
        )}
      >
        {letter}
      </motion.div>
    );
  }

  return (
    <div
      className={cn(
        cellSize,
        "flex items-center justify-center font-bold uppercase border rounded transition-colors",
        stateStyles[state],
        letter && state === "empty" && "border-muted-foreground",
      )}
    >
      {letter}
    </div>
  );
};
