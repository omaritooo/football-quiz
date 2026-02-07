import type { LetterGuess, LetterState } from "@/types/wordle";

export const MAX_GUESSES = 6;

export function evaluateGuess(guess: string, answer: string): LetterGuess[] {
  const normalizedGuess = guess.toUpperCase();
  const normalizedAnswer = answer.toUpperCase();
  const wordLength = normalizedAnswer.length;

  const result: LetterGuess[] = new Array(wordLength);
  const answerLetters = normalizedAnswer.split("");
  const usedIndices = new Set<number>();

  for (let i = 0; i < wordLength; i++) {
    const letter = normalizedGuess[i];
    if (letter === answerLetters[i]) {
      result[i] = { letter, state: "correct" };
      usedIndices.add(i);
    }
  }

  for (let i = 0; i < wordLength; i++) {
    if (result[i]) continue;

    const letter = normalizedGuess[i];
    let found = false;

    for (let j = 0; j < answerLetters.length; j++) {
      if (!usedIndices.has(j) && answerLetters[j] === letter) {
        result[i] = { letter, state: "present" };
        usedIndices.add(j);
        found = true;
        break;
      }
    }

    if (!found) {
      result[i] = { letter, state: "absent" };
    }
  }

  return result;
}

export function isCorrectGuess(guess: string, answer: string): boolean {
  return guess.toUpperCase() === answer.toUpperCase();
}

export function getKeyboardStates(
  guesses: LetterGuess[][],
): Map<string, LetterState> {
  const states = new Map<string, LetterState>();

  for (const guess of guesses) {
    for (const { letter, state } of guess) {
      const current = states.get(letter);
      if (
        !current ||
        state === "correct" ||
        (state === "present" && current === "absent")
      ) {
        states.set(letter, state);
      }
    }
  }

  return states;
}

export function createEmptyRow(wordLength: number): LetterGuess[] {
  return Array.from({ length: wordLength }, () => ({
    letter: "",
    state: "empty" as const,
  }));
}

export function createCurrentRow(
  currentGuess: string,
  wordLength: number,
): LetterGuess[] {
  const row: LetterGuess[] = [];

  for (let i = 0; i < wordLength; i++) {
    if (i < currentGuess.length) {
      row.push({ letter: currentGuess[i], state: "empty" });
    } else {
      row.push({ letter: "", state: "empty" });
    }
  }

  return row;
}

export const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
];
