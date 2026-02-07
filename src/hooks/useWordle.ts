import { useState, useCallback } from "react";
import type { WordleState, LetterState } from "@/types/wordle";
import {
  evaluateGuess,
  isCorrectGuess,
  getKeyboardStates,
  MAX_GUESSES,
} from "@/utils/wordle";
import { getRandomPlayerWord } from "@/constants/wordle-words";

interface UseWordleReturn {
  state: WordleState;
  keyboardStates: Map<string, LetterState>;
  addLetter: (letter: string) => void;
  removeLetter: () => void;
  submitGuess: () => {
    isCorrect: boolean;
    isComplete: boolean;
  };
  newGame: () => void;
  shake: boolean;
  setShake: (shake: boolean) => void;
}

export function useWordle(): UseWordleReturn {
  const createInitialState = (): WordleState => {
    const player = getRandomPlayerWord();
    return {
      targetWord: player.normalized,
      targetDisplay: player.surname,
      playerName: player.fullName,
      wordLength: player.normalized.length,
      guesses: [],
      currentGuess: "",
      guessCount: 0,
      maxGuesses: MAX_GUESSES,
      isComplete: false,
      isCorrect: false,
      gameNumber: 1,
    };
  };

  const [state, setState] = useState<WordleState>(createInitialState);
  const [shake, setShake] = useState(false);

  const keyboardStates = getKeyboardStates(state.guesses);

  const addLetter = useCallback(
    (letter: string) => {
      if (state.isComplete) return;

      setState((prev) => {
        if (prev.currentGuess.length >= prev.wordLength) {
          return prev;
        }
        return {
          ...prev,
          currentGuess: prev.currentGuess + letter.toUpperCase(),
        };
      });
    },
    [state.isComplete],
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
      return {
        isCorrect: state.isCorrect,
        isComplete: true,
      };
    }

    if (state.currentGuess.length !== state.wordLength) {
      return { isCorrect: false, isComplete: false };
    }

    const feedback = evaluateGuess(state.currentGuess, state.targetWord);
    const correct = isCorrectGuess(state.currentGuess, state.targetWord);
    const newGuessCount = state.guessCount + 1;
    const complete = correct || newGuessCount >= MAX_GUESSES;

    setState((prev) => ({
      ...prev,
      guesses: [...prev.guesses, feedback],
      currentGuess: "",
      guessCount: newGuessCount,
      isCorrect: correct,
      isComplete: complete,
    }));

    return { isCorrect: correct, isComplete: complete };
  }, [state]);

  const newGame = useCallback(() => {
    const player = getRandomPlayerWord();
    setState((prev) => ({
      targetWord: player.normalized,
      targetDisplay: player.surname,
      playerName: player.fullName,
      wordLength: player.normalized.length,
      guesses: [],
      currentGuess: "",
      guessCount: 0,
      maxGuesses: MAX_GUESSES,
      isComplete: false,
      isCorrect: false,
      gameNumber: prev.gameNumber + 1,
    }));
  }, []);

  return {
    state,
    keyboardStates,
    addLetter,
    removeLetter,
    submitGuess,
    newGame,
    shake,
    setShake,
  };
}
