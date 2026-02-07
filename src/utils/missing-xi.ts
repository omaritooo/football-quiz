import type { LetterGuess, LetterState } from "@/types/missing-xi";

export function normalizeName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "");
}

export function evaluateGuess(guess: string, answer: string): LetterGuess[] {
  const normalizedGuess = guess.toUpperCase();
  const normalizedAnswer = normalizeName(answer);

  const result: LetterGuess[] = new Array(normalizedGuess.length);
  const answerLetters = normalizedAnswer.split("");
  const usedIndices = new Set<number>();

  for (let i = 0; i < normalizedGuess.length; i++) {
    const letter = normalizedGuess[i];
    if (i < answerLetters.length && letter === answerLetters[i]) {
      result[i] = { letter, state: "correct" };
      usedIndices.add(i);
    }
  }

  for (let i = 0; i < normalizedGuess.length; i++) {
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
  return guess.toUpperCase() === normalizeName(answer);
}

export function createDottedName(name: string): string {
  const normalized = normalizeName(name);
  return normalized
    .split("")
    .map(() => ".")
    .join("");
}

export function getNameLetterCount(name: string): number {
  return normalizeName(name).length;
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

export function createEmptyRow(length: number): LetterGuess[] {
  return Array.from({ length }, () => ({
    letter: "",
    state: "empty" as const,
  }));
}

export function createCurrentRow(
  currentGuess: string,
  targetLength: number,
): LetterGuess[] {
  const row: LetterGuess[] = [];

  for (let i = 0; i < targetLength; i++) {
    if (i < currentGuess.length) {
      row.push({ letter: currentGuess[i], state: "empty" });
    } else {
      row.push({ letter: "", state: "empty" });
    }
  }

  return row;
}
