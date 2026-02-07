import { useState, useCallback } from "react";
import type { Player, GameState, FeedbackItem } from "@/types/who-are-ya";
import { evaluatePlayerGuess, isCorrectPlayerGuess } from "@/utils/who-are-ya";

interface UseWhoAreYaOptions {
  answer: Player;
  maxGuesses?: number;
}

interface GuessResult {
  feedback: FeedbackItem[];
  isCorrect: boolean;
  isGameOver: boolean;
}

interface UseWhoAreYaReturn {
  state: GameState;
  allFeedback: FeedbackItem[][];
  makeGuess: (guess: Player) => GuessResult;
  reset: (newAnswer?: Player) => void;
}

export function useWhoAreYa({
  answer: initialAnswer,
  maxGuesses = 6,
}: UseWhoAreYaOptions): UseWhoAreYaReturn {
  const [state, setState] = useState<GameState>({
    answer: initialAnswer,
    guesses: [],
    maxGuesses,
    isComplete: false,
    isWon: false,
  });

  const [allFeedback, setAllFeedback] = useState<FeedbackItem[][]>([]);

  const makeGuess = useCallback(
    (guess: Player): GuessResult => {
      const feedback = evaluatePlayerGuess(guess, state.answer);
      const isCorrect = isCorrectPlayerGuess(guess, state.answer);

      let isGameOver = false;

      if (!state.isComplete) {
        setState((prev) => {
          const newGuessCount = prev.guesses.length + 1;
          const gameOver = isCorrect || newGuessCount >= prev.maxGuesses;
          isGameOver = gameOver;

          return {
            ...prev,
            guesses: [...prev.guesses, guess],
            isComplete: gameOver,
            isWon: isCorrect,
          };
        });

        setAllFeedback((prev) => [...prev, feedback]);
      }

      return { feedback, isCorrect, isGameOver };
    },
    [state.answer, state.isComplete],
  );

  const reset = useCallback(
    (newAnswer?: Player) => {
      setState({
        answer: newAnswer ?? initialAnswer,
        guesses: [],
        maxGuesses,
        isComplete: false,
        isWon: false,
      });
      setAllFeedback([]);
    },
    [initialAnswer, maxGuesses],
  );

  return {
    state,
    allFeedback,
    makeGuess,
    reset,
  };
}
