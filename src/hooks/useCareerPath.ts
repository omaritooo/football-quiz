import { useState, useCallback, useMemo } from "react";
import type { Player, ClubHistory } from "@/types/who-are-ya";

export interface CareerPathState {
  answer: Player;
  revealedCount: number;
  guesses: Player[];
  isComplete: boolean;
  isWon: boolean;
}

export interface CareerPathResult {
  state: CareerPathState;
  revealedClubs: ClubHistory[];
  makeGuess: (player: Player) => { correct: boolean };
  skip: () => void;
}

export const useCareerPath = (answer: Player): CareerPathResult => {
  const sortedClubs = useMemo(
    () => [...answer.clubs].sort((a, b) => a.from - b.from),
    [answer.clubs],
  );

  const [state, setState] = useState<CareerPathState>({
    answer,
    revealedCount: 1,
    guesses: [],
    isComplete: false,
    isWon: false,
  });

  const revealedClubs = sortedClubs.slice(0, state.revealedCount);

  const makeGuess = useCallback(
    (player: Player) => {
      if (state.isComplete) {
        return { correct: false };
      }

      const isCorrect = player.id === answer.id;

      setState((prev) => {
        if (isCorrect) {
          return {
            ...prev,
            guesses: [...prev.guesses, player],
            isComplete: true,
            isWon: true,
          };
        }

        const allClubsRevealed = prev.revealedCount >= sortedClubs.length;
        if (allClubsRevealed) {
          return {
            ...prev,
            guesses: [...prev.guesses, player],
            isComplete: true,
            isWon: false,
          };
        }

        const newRevealedCount = Math.min(
          prev.revealedCount + 1,
          sortedClubs.length,
        );

        return {
          ...prev,
          guesses: [...prev.guesses, player],
          revealedCount: newRevealedCount,
          isComplete: false,
          isWon: false,
        };
      });

      return { correct: isCorrect };
    },
    [answer.id, state.isComplete, sortedClubs.length],
  );

  const skip = useCallback(() => {
    if (state.isComplete) return;

    setState((prev) => {
      const newRevealedCount = Math.min(
        prev.revealedCount + 1,
        sortedClubs.length,
      );
      return {
        ...prev,
        revealedCount: newRevealedCount,
        isComplete: false,
      };
    });
  }, [state.isComplete, sortedClubs.length]);

  return {
    state,
    revealedClubs,
    makeGuess,
    skip,
  };
};
