import { useEffect, useCallback, useState } from "react";
import type { MatchPlayer } from "@/types/missing-xi";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LetterCell } from "./LetterCell";
import { useWordleGuess } from "@/hooks/useWordleGuess";
import {
  createEmptyRow,
  createCurrentRow,
  normalizeName,
} from "@/utils/missing-xi";
import { cn } from "@/lib/utils";

interface WordleModalProps {
  player: MatchPlayer;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (isCorrect: boolean) => void;
}

export const WordleModal = ({
  player,
  isOpen,
  onClose,
  onComplete,
}: WordleModalProps) => {
  const targetLength = normalizeName(player.name).length;
  const maxGuesses = 5;

  const { state, addLetter, removeLetter, submitGuess } = useWordleGuess({
    playerId: player.id,
    targetName: player.name,
    maxGuesses,
  });

  const [isRevealing, setIsRevealing] = useState(false);

  const handleSubmit = useCallback(() => {
    if (state.currentGuess.length !== targetLength || isRevealing) return;

    setIsRevealing(true);

    setTimeout(
      () => {
        const result = submitGuess();
        setIsRevealing(false);

        if (result.isComplete) {
          setTimeout(() => {
            onComplete(result.isCorrect);
          }, 500);
        }
      },
      targetLength * 100 + 300,
    );
  }, [
    state.currentGuess.length,
    targetLength,
    isRevealing,
    submitGuess,
    onComplete,
  ]);

  useEffect(() => {
    if (!isOpen || state.isComplete || isRevealing) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSubmit();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        removeLetter();
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        addLetter(e.key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isOpen,
    state.isComplete,
    isRevealing,
    addLetter,
    removeLetter,
    handleSubmit,
  ]);

  const gridRows = [];

  for (let i = 0; i < state.guesses.length; i++) {
    gridRows.push(state.guesses[i]);
  }

  if (!state.isComplete && gridRows.length < maxGuesses) {
    gridRows.push(createCurrentRow(state.currentGuess, targetLength));
  }

  while (gridRows.length < maxGuesses) {
    gridRows.push(createEmptyRow(targetLength));
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-sm sm:max-w-md"
        showCloseButton={!state.isComplete}
      >
        <DialogHeader className="items-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              {player.jerseyNumber}
            </div>
            <div className="text-sm text-muted-foreground">
              {player.positionLabel}
            </div>
          </div>
          <DialogTitle className="text-lg font-semibold">
            {targetLength} Letters
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-1.5 my-4">
          {gridRows.map((row, rowIndex) => {
            const isCurrentRevealRow =
              isRevealing && rowIndex === state.guesses.length;
            return (
              <div key={rowIndex} className="flex gap-1">
                {row.map((cell, cellIndex) => (
                  <LetterCell
                    key={cellIndex}
                    letter={cell.letter}
                    state={cell.state}
                    isRevealing={isCurrentRevealRow}
                    revealDelay={cellIndex * 0.1}
                    size="sm"
                  />
                ))}
              </div>
            );
          })}
        </div>

        {state.isComplete && (
          <div
            className={cn(
              "text-center py-3 rounded-lg font-semibold",
              state.isCorrect
                ? "bg-game-correct/20 text-game-correct"
                : "bg-destructive/20 text-destructive",
            )}
          >
            {state.isCorrect
              ? "Correct!"
              : `It was ${normalizeName(player.name)}`}
          </div>
        )}

        {!state.isComplete && (
          <p className="text-center text-xs text-muted-foreground mt-2">
            Type with your keyboard • Press Enter to submit
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
};
