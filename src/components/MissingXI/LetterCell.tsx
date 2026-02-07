import type { LetterState } from "@/types/missing-xi";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface LetterCellProps {
  letter: string;
  state: LetterState;
  isRevealing?: boolean;
  revealDelay?: number;
  size?: "sm" | "md";
}

const stateStyles: Record<LetterState, string> = {
  correct: "bg-game-correct text-white border-game-correct",
  present: "bg-game-partial text-white border-game-partial",
  absent: "bg-game-cell text-foreground border-game-cell",
  empty: "bg-transparent border-border border-2",
};

export const LetterCell = ({
  letter,
  state,
  isRevealing = false,
  revealDelay = 0,
  size = "md",
}: LetterCellProps) => {
  const sizeStyles = {
    sm: "w-8 h-9 text-sm",
    md: "w-10 h-11 text-base",
  };

  if (isRevealing && state !== "empty") {
    return (
      <motion.div
        initial={{ rotateX: 0 }}
        animate={{ rotateX: 360 }}
        transition={{ duration: 0.5, delay: revealDelay }}
        className={cn(
          "flex items-center justify-center font-bold uppercase border rounded-md",
          sizeStyles[size],
          stateStyles[state],
        )}
      >
        {letter}
      </motion.div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center font-bold uppercase border rounded-md transition-colors",
        sizeStyles[size],
        stateStyles[state],
        letter && state === "empty" && "border-muted-foreground",
      )}
    >
      {letter}
    </div>
  );
};
