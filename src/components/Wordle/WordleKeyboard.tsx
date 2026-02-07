import type { LetterState } from "@/types/wordle";
import { KEYBOARD_ROWS } from "@/utils/wordle";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface WordleKeyboardProps {
  keyStates: Map<string, LetterState>;
  onKeyPress: (key: string) => void;
  disabled?: boolean;
}

const stateStyles: Record<LetterState | "default", string> = {
  correct:
    "bg-game-correct text-white border-game-correct hover:bg-game-correct/90",
  present:
    "bg-game-partial text-white border-game-partial hover:bg-game-partial/90",
  absent: "bg-game-cell text-white border-game-cell hover:bg-game-cell/90",
  empty: "bg-muted hover:bg-muted/80 text-foreground",
  default: "bg-muted hover:bg-muted/80 text-foreground",
};

export const WordleKeyboard = ({
  keyStates,
  onKeyPress,
  disabled = false,
}: WordleKeyboardProps) => {
  const getKeyStyle = (key: string): string => {
    const state = keyStates.get(key);
    return stateStyles[state ?? "default"];
  };

  return (
    <div className="flex flex-col items-center gap-1.5 w-full max-w-lg mx-auto">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1 justify-center w-full">
          {row.map((key) => {
            const isSpecialKey = key === "ENTER" || key === "⌫";
            return (
              <motion.button
                key={key}
                whileTap={{ scale: 0.95 }}
                onClick={() => onKeyPress(key)}
                disabled={disabled}
                className={cn(
                  "font-semibold rounded transition-colors",
                  isSpecialKey
                    ? "px-2 sm:px-4 h-12 sm:h-14 text-xs sm:text-sm min-w-[52px] sm:min-w-[65px]"
                    : "w-8 sm:w-10 h-12 sm:h-14 text-sm sm:text-lg",
                  getKeyStyle(key),
                  disabled && "opacity-50 cursor-not-allowed",
                )}
              >
                {key}
              </motion.button>
            );
          })}
        </div>
      ))}
    </div>
  );
};
