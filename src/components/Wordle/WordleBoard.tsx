import { useEffect, useCallback, useState, useRef } from "react";
import { useWordle } from "@/hooks/useWordle";
import { WordleRow } from "./WordleRow";
import { WordleKeyboard } from "./WordleKeyboard";
import { createEmptyRow, createCurrentRow, MAX_GUESSES } from "@/utils/wordle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw, Trophy, X } from "lucide-react";

export const WordleBoard = () => {
  const {
    state,
    keyboardStates,
    addLetter,
    removeLetter,
    submitGuess,
    newGame,
    shake,
  } = useWordle();

  const containerRef = useRef<HTMLDivElement>(null);
  const [revealingRow, setRevealingRow] = useState<number | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);

  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (state.isComplete || revealingRow !== null) return;

      if (key === "ENTER") {
        if (state.currentGuess.length !== state.wordLength) {
          setShowToast("Not enough letters");
          setTimeout(() => setShowToast(null), 1500);
          return;
        }

        const result = submitGuess();

        setRevealingRow(state.guesses.length);
        setTimeout(
          () => {
            setRevealingRow(null);
            if (result.isComplete) {
              if (result.isCorrect) {
                setShowToast("Brilliant!");
              } else {
                setShowToast(state.playerName);
              }
            }
          },
          state.wordLength * 300 + 1000,
        );
      } else if (key === "⌫") {
        removeLetter();
      } else {
        addLetter(key);
      }
    },
    [state, addLetter, removeLetter, submitGuess, revealingRow],
  );

  useEffect(() => {
    if (state.isComplete || revealingRow !== null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleKeyPress("ENTER");
      } else if (e.key === "Backspace") {
        e.preventDefault();
        handleKeyPress("⌫");
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleKeyPress(e.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state.isComplete, revealingRow, handleKeyPress]);

  const gridRows = [];

  for (let i = 0; i < state.guesses.length; i++) {
    gridRows.push({
      cells: state.guesses[i],
      isRevealing: revealingRow === i,
      isCurrentRow: false,
    });
  }

  if (!state.isComplete && gridRows.length < MAX_GUESSES) {
    gridRows.push({
      cells: createCurrentRow(state.currentGuess, state.wordLength),
      isRevealing: false,
      isCurrentRow: true,
      isInvalidShake: shake,
    });
  }

  while (gridRows.length < MAX_GUESSES) {
    gridRows.push({
      cells: createEmptyRow(state.wordLength),
      isRevealing: false,
      isCurrentRow: false,
    });
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      className="flex flex-col items-center gap-6 w-full max-w-xl mx-auto px-4 outline-none"
    >
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-foreground text-background px-4 py-2 rounded-lg font-semibold z-50"
          >
            {showToast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center">
        <h2 className="text-2xl font-bold mb-1">Football Wordle</h2>
        <p className="text-sm text-muted-foreground">
          Guess the player&apos;s surname ({state.wordLength} letters)
        </p>
      </div>

      <div className="flex flex-col items-center gap-1.5">
        {gridRows.map((row, rowIndex) => (
          <WordleRow
            key={rowIndex}
            cells={row.cells}
            isRevealing={row.isRevealing}
            isCurrentRow={row.isCurrentRow}
            isInvalidShake={row.isInvalidShake}
          />
        ))}
      </div>

      <AnimatePresence>
        {state.isComplete && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            className={cn(
              "flex flex-col items-center gap-4 p-6 rounded-xl w-full",
              state.isCorrect ? "bg-game-correct/10" : "bg-destructive/10",
            )}
          >
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2">
                {state.isCorrect ? (
                  <Trophy className="w-6 h-6 text-game-correct" />
                ) : (
                  <X className="w-6 h-6 text-destructive" />
                )}
                <span
                  className={cn(
                    "text-xl font-bold",
                    state.isCorrect ? "text-game-correct" : "text-destructive",
                  )}
                >
                  {state.isCorrect
                    ? `You got it in ${state.guessCount} ${state.guessCount === 1 ? "try" : "tries"}!`
                    : "Better luck next time!"}
                </span>
              </div>
              <p className="text-lg font-semibold">{state.playerName}</p>
            </div>

            <Button onClick={newGame} className="gap-2">
              <RotateCcw className="w-4 h-4" />
              Play Again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full">
        <WordleKeyboard
          keyStates={keyboardStates}
          onKeyPress={handleKeyPress}
          disabled={state.isComplete || revealingRow !== null}
        />
      </div>

      {!state.isComplete && (
        <p className="text-center text-xs text-muted-foreground">
          Start typing to guess the player
        </p>
      )}
    </div>
  );
};
