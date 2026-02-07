import { useState, useCallback } from "react";
import type { PlayerGuessState } from "@/types/missing-xi";
import {
  evaluateGuess,
  isCorrectGuess,
  normalizeName,
} from "@/utils/missing-xi";

interface UseWordleGuessOptions {
  playerId: string;
  targetName: string;
  maxGuesses?: number;
}

interface UseWordleGuessReturn {
  state: PlayerGuessState;
  addLetter: (letter: string) => void;
  removeLetter: () => void;
  submitGuess: () => { isCorrect: boolean; isComplete: boolean };
  reset: () => void;
}

export function useWordleGuess({
  playerId,
  targetName,
  maxGuesses = 5,
}: UseWordleGuessOptions): UseWordleGuessReturn {
  const normalizedTarget = normalizeName(targetName);

  const createInitialState = (): PlayerGuessState => ({
    playerId,
    targetName: normalizedTarget,
    guesses: [],
    currentGuess: "",
    isComplete: false,
    isCorrect: false,
    guessCount: 0,
    maxGuesses,
  });

  const [state, setState] = useState<PlayerGuessState>(createInitialState);

  const addLetter = useCallback(
    (letter: string) => {
      if (state.isComplete) return;

      setState((prev) => {
        if (prev.currentGuess.length >= normalizedTarget.length) {
          return prev;
        }
        return {
          ...prev,
          currentGuess: prev.currentGuess + letter.toUpperCase(),
        };
      });
    },
    [state.isComplete, normalizedTarget.length],
  );

  const removeLetter = useCallback(() => {
    if (state.isComplete) return;

    setState((prev) => ({
      ...prev,
      currentGuess: prev.currentGuess.slice(0, -1),
    }));
  }, [state.isComplete]);

  const submitGuess = useCallback(() => {
    if (state.isComplete) {
      return { isCorrect: state.isCorrect, isComplete: true };
    }

    if (state.currentGuess.length !== normalizedTarget.length) {
      return { isCorrect: false, isComplete: false };
    }

    const feedback = evaluateGuess(state.currentGuess, targetName);
    const correct = isCorrectGuess(state.currentGuess, targetName);
    const newGuessCount = state.guessCount + 1;
    const complete = correct || newGuessCount >= maxGuesses;

    setState((prev) => ({
      ...prev,
      guesses: [...prev.guesses, feedback],
      currentGuess: "",
      guessCount: newGuessCount,
      isCorrect: correct,
      isComplete: complete,
    }));

    return { isCorrect: correct, isComplete: complete };
  }, [state, targetName, normalizedTarget.length, maxGuesses]);

  const reset = useCallback(() => {
    setState(createInitialState());
  }, [playerId, normalizedTarget, maxGuesses]);

  return {
    state,
    addLetter,
    removeLetter,
    submitGuess,
    reset,
  };
}
